import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { prisma } from '@workflow-platform/database';
import axios from 'axios';

@Processor('workflows')
export class WorkflowProcessor extends WorkerHost {
    async process(job: Job<any, any, string>): Promise<any> {
        const { workflowId, input } = job.data;
        console.log(`Starting execution for workflow ${workflowId}, job ${job.id}`);

        // Create a new WorkflowRun record
        const run = await prisma.workflowRun.create({
            data: {
                workflowId,
                status: 'RUNNING',
                input: input || {},
            },
        });

        try {
            const workflow = await prisma.workflow.findUnique({
                where: { id: workflowId },
            });

            if (!workflow) {
                throw new Error(`Workflow ${workflowId} not found`);
            }

            const definition = workflow.definition as any;
            const nodes = definition.nodes || [];
            const edges = definition.edges || [];

            // Find trigger node
            const triggerNode = nodes.find((n: any) => n.data?.type === 'trigger');
            if (!triggerNode) {
                throw new Error('No trigger node found in workflow definition');
            }

            let currentNodeId = triggerNode.id;
            const results: Record<string, any> = {};
            results[currentNodeId] = { status: 'triggered', input };

            // Simple linear execution for MVP: follow edges from the current node
            while (currentNodeId) {
                const outgoingEdge = edges.find((e: any) => e.source === currentNodeId);
                if (!outgoingEdge) {
                    console.log(`No more outgoing edges for node ${currentNodeId}. Execution finished.`);
                    break;
                }

                const nextNodeId = outgoingEdge.target;
                const nextNode = nodes.find((n: any) => n.id === nextNodeId);

                if (!nextNode) {
                    console.log(`Next node ${nextNodeId} not found. Execution stopping.`);
                    break;
                }

                console.log(`Executing node ${nextNodeId} (${nextNode.data?.label})`);
                const nodeOutput = await this.executeNode(nextNode, results[currentNodeId]);
                results[nextNodeId] = nodeOutput;

                currentNodeId = nextNodeId;
            }

            // Update run as COMPLETED
            await prisma.workflowRun.update({
                where: { id: run.id },
                data: {
                    status: 'COMPLETED',
                    output: results,
                },
            });

            console.log(`Workflow run ${run.id} completed successfully`);
            return { status: 'completed', runId: run.id };
        } catch (error: any) {
            console.error(`Workflow run ${run.id} failed:`, error.message);

            // Update run as FAILED
            await prisma.workflowRun.update({
                where: { id: run.id },
                data: {
                    status: 'FAILED',
                    output: { error: error.message },
                },
            });

            throw error;
        }
    }

    private async executeNode(node: any, previousOutput: any): Promise<any> {
        const nodeType = node.data?.nodeType;
        const config = node.data?.config || {};

        switch (nodeType) {
            case 'log':
                console.log(`[WORKFLOW LOG] Node ${node.id}:`, config.message || 'No message provided');
                return { message: config.message, status: 'logged' };

            case 'delay':
                const delayMs = parseInt(config.duration, 10) || 1000;
                console.log(`[WORKFLOW DELAY] Node ${node.id}: waiting ${delayMs}ms`);
                await new Promise((resolve) => setTimeout(resolve, delayMs));
                return { duration: delayMs, status: 'delayed' };

            case 'httpRequest':
                console.log(`[WORKFLOW HTTP] Node ${node.id}: ${config.method} ${config.url}`);
                try {
                    const response = await axios({
                        method: config.method || 'GET',
                        url: config.url,
                        data: config.body,
                        headers: config.headers,
                    });
                    return {
                        status: response.status,
                        data: response.data,
                    };
                } catch (error: any) {
                    throw new Error(`HTTP Request failed: ${error.message}`);
                }

            default:
                console.warn(`Unknown node type: ${nodeType}`);
                return { status: 'skipped', reason: 'unknown type' };
        }
    }
}
