import { Processor, WorkerHost } from "@nestjs/bullmq";
import { Job } from "bullmq";
import { prisma } from "@workflow-platform/database";
import axios from "axios";
import io from "socket.io-client";
import { IWorkflowDefinition, INode } from "@workflow-platform/shared";

@Processor("workflows")
export class WorkflowProcessor extends WorkerHost {
  private socket: any;

  constructor() {
    super();
    this.socket = io(process.env.API_URL || "http://localhost:3000");
  }

  async process(
    job: Job<
      { runId: string; workflowId: string; definition: any; input: any },
      any,
      string
    >,
  ): Promise<any> {
    const { runId, workflowId, definition, input } = job.data;
    console.log(
      `Starting execution for workflow ${workflowId}, run ${runId}, job ${job.id}`,
    );

    // Emit run started event
    this.socket.emit("run:started", { runId, status: "RUNNING" });

    try {
      // Update run status to RUNNING
      await prisma.workflowRun.update({
        where: { id: runId },
        data: {
          status: "RUNNING",
          startedAt: new Date(),
        },
      });

      if (!definition) {
        throw new Error(`Workflow definition not provided for run ${runId}`);
      }

      const workflowDefinition = definition as IWorkflowDefinition;
      const nodes = workflowDefinition.nodes || [];
      const edges = workflowDefinition.edges || [];

      // Find trigger node
      const triggerNode = nodes.find((n) => n.data?.type === "trigger");
      if (!triggerNode) {
        throw new Error("No trigger node found in workflow definition");
      }

      const results: Record<string, any> = {};
      results[triggerNode.id] = { status: "triggered", input };

      // Emit trigger node completion
      this.socket.emit("node:completed", {
        runId,
        nodeId: triggerNode.id,
        status: "COMPLETED",
        output: results[triggerNode.id],
      });

      // Queue-based execution to support parallel branching
      const queue: { nodeId: string; input: any }[] = [];

      // Find initial nodes connected to trigger
      const initialEdges = edges.filter((e) => e.source === triggerNode.id);
      for (const edge of initialEdges) {
        queue.push({ nodeId: edge.target, input: results[triggerNode.id] });
      }

      while (queue.length > 0) {
        const { nodeId, input: nodeInput } = queue.shift()!;

        // Skip if already executed in this run (basic loop prevention)
        if (results[nodeId]) continue;

        const node = nodes.find((n) => n.id === nodeId);
        if (!node) continue;

        console.log(`Executing node ${nodeId} (${node.data?.label})`);

        // Emit node started
        this.socket.emit("node:started", {
          runId,
          nodeId,
          status: "RUNNING",
        });

        try {
          const nodeOutput = await this.executeNode(node, nodeInput);
          results[nodeId] = nodeOutput;

          // Emit node completed
          this.socket.emit("node:completed", {
            runId,
            nodeId,
            status: "COMPLETED",
            output: nodeOutput,
          });

          // Find all outgoing edges
          const outgoingEdges = edges.filter((e) => e.source === nodeId);

          // Handle conditional nodes vs regular nodes
          if (node.data?.nodeType === "if-else") {
            const conditionResult = nodeOutput.result ? "true" : "false";
            const branchEdges = outgoingEdges.filter(
              (e) => e.sourceHandle === conditionResult,
            );
            for (const edge of branchEdges) {
              queue.push({ nodeId: edge.target, input: nodeOutput });
            }
          } else {
            // Regular node: follow all outgoing edges (parallel)
            for (const edge of outgoingEdges) {
              queue.push({ nodeId: edge.target, input: nodeOutput });
            }
          }
        } catch (error: any) {
          console.error(`Node ${nodeId} failed:`, error.message);
          results[nodeId] = { status: "FAILED", error: error.message };

          // Emit node failed
          this.socket.emit("node:failed", {
            runId,
            nodeId,
            status: "FAILED",
            error: error.message,
          });

          // For now, we stop this branch if a node fails.
        }
      }

      // Update run as COMPLETED
      await prisma.workflowRun.update({
        where: { id: runId },
        data: {
          status: "COMPLETED",
          output: results,
          completedAt: new Date(),
        },
      });

      // Emit run completed
      this.socket.emit("run:completed", {
        runId,
        status: "COMPLETED",
        output: results,
      });

      console.log(`Workflow run ${runId} completed successfully`);
      return { status: "completed", runId };
    } catch (error: any) {
      console.error(`Workflow run ${runId} failed:`, error.message);

      // Update run as FAILED
      await prisma.workflowRun.update({
        where: { id: runId },
        data: {
          status: "FAILED",
          output: { error: error.message },
          completedAt: new Date(),
        },
      });

      // Emit run failed
      this.socket.emit("run:failed", {
        runId,
        status: "FAILED",
        error: error.message,
      });

      throw error;
    }
  }

  private async executeNode(node: INode, input: any): Promise<any> {
    const nodeType = node.data?.nodeType;
    const config = node.data?.config || {};

    switch (nodeType) {
      case "log":
        console.log(
          `[WORKFLOW LOG] Node ${node.id}:`,
          config.message || "No message provided",
        );
        return { message: config.message, status: "logged" };

      case "delay": {
        const delayMs = parseInt(config.duration, 10) || 1000;
        console.log(`[WORKFLOW DELAY] Node ${node.id}: waiting ${delayMs}ms`);
        await new Promise((resolve) => setTimeout(resolve, delayMs));
        return { duration: delayMs, status: "delayed" };
      }

      case "httpRequest": {
        const retries = parseInt(config.retries, 10) || 0;
        let lastError: any;

        for (let attempt = 0; attempt <= retries; attempt++) {
          try {
            console.log(
              `[WORKFLOW HTTP] Node ${node.id}: ${config.method} ${config.url} (Attempt ${attempt + 1})`,
            );
            const response = await axios({
              method: config.method || "GET",
              url: config.url,
              data: config.body,
              headers: config.headers,
            });
            return {
              status: response.status,
              data: response.data,
            };
          } catch (error: any) {
            lastError = error;
            console.warn(
              `[WORKFLOW HTTP] Node ${node.id} failed attempt ${attempt + 1}: ${error.message}`,
            );
            if (attempt < retries) {
              const delay = Math.pow(2, attempt) * 1000; // Exponential backoff
              await new Promise((resolve) => setTimeout(resolve, delay));
            }
          }
        }
        throw new Error(
          `HTTP Request failed after ${retries + 1} attempts: ${lastError.message}`,
        );
      }

      case "if-else": {
        const { condition, value1, value2 } = config;
        // Simple evaluator: value1 [condition] value2
        let result = false;
        const v1 = this.resolveVariable(value1, input);
        const v2 = this.resolveVariable(value2, input);

        switch (condition) {
          case "equals":
            result = v1 === v2;
            break;
          case "notEquals":
            result = v1 !== v2;
            break;
          case "greaterThan":
            result = Number(v1) > Number(v2);
            break;
          case "lessThan":
            result = Number(v1) < Number(v2);
            break;
          case "contains":
            result = String(v1).includes(String(v2));
            break;
          default:
            result = !!v1;
        }
        return { result, status: "evaluated", v1, v2, condition };
      }

      case "github": {
        const { action, repo, token, data } = config;
        const headers = {
          Authorization: `token ${token}`,
          Accept: "application/vnd.github.v3+json",
          "User-Agent": "Workflow-Platform",
        };

        try {
          switch (action) {
            case "create-issue": {
              const payload =
                typeof data === "string" ? JSON.parse(data) : data;
              const response = await axios.post(
                `https://api.github.com/repos/${repo}/issues`,
                payload,
                { headers },
              );
              return { status: "success", data: response.data };
            }
            case "get-repo": {
              const response = await axios.get(
                `https://api.github.com/repos/${repo}`,
                { headers },
              );
              return { status: "success", data: response.data };
            }
            case "get-user": {
              const response = await axios.get(
                `https://api.github.com/users/${repo}`,
                { headers },
              );
              return { status: "success", data: response.data };
            }
            default:
              throw new Error(`Unknown GitHub action: ${action}`);
          }
        } catch (error: any) {
          throw new Error(`GitHub action failed: ${error.message}`);
        }
      }

      default:
        console.warn(`Unknown node type: ${nodeType}`);
        return { status: "skipped", reason: "unknown type" };
    }
  }

  private resolveVariable(variable: string, input: any): any {
    if (!variable || typeof variable !== "string") return variable;

    // Support for simple $input reference or direct values
    if (variable === "$input") return input;

    // Simple path resolution (e.g., $input.data.status)
    if (variable.startsWith("$input.")) {
      const path = variable.substring(7).split(".");
      let current = input;
      for (const part of path) {
        if (current && typeof current === "object") {
          current = current[part];
        } else {
          return undefined;
        }
      }
      return current;
    }

    return variable;
  }
}
