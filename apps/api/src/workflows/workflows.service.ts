import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from "@nestjs/common";
import { InjectQueue } from "@nestjs/bullmq";
import { Queue } from "bullmq";
import { prisma, Workflow, WorkflowRun } from "@workflow-platform/database";
import { CreateWorkflowDto, UpdateWorkflowDto } from "./dto/workflow.dto";
import { WorkflowValidator } from "@workflow-platform/core";

@Injectable()
export class WorkflowsService {
  constructor(@InjectQueue("workflows") private workflowsQueue: Queue) { }

  async findAll(): Promise<any[]> {
    return prisma.workflow.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        _count: {
          select: { runs: true },
        },
      },
    });
  }

  async getRuns(workflowId: string): Promise<WorkflowRun[]> {
    return prisma.workflowRun.findMany({
      where: { workflowId },
      orderBy: { createdAt: "desc" },
      take: 20,
    });
  }

  async findOne(id: string): Promise<Workflow & { runs: WorkflowRun[] }> {
    const workflow = await prisma.workflow.findUnique({
      where: { id },
      include: { runs: true },
    });
    if (!workflow) {
      throw new NotFoundException(`Workflow with ID ${id} not found`);
    }
    return workflow as Workflow & { runs: WorkflowRun[] };
  }

  async create(data: CreateWorkflowDto): Promise<Workflow> {
    const errors = WorkflowValidator.validate(data.definition);
    if (errors.length > 0) {
      throw new BadRequestException({
        message: "Workflow validation failed",
        errors,
      });
    }

    return prisma.workflow.create({
      data: {
        name: data.name,
        definition: data.definition,
      },
    });
  }

  async update(id: string, data: UpdateWorkflowDto): Promise<Workflow> {
    if (data.definition) {
      const errors = WorkflowValidator.validate(data.definition);
      if (errors.length > 0) {
        throw new BadRequestException({
          message: "Workflow validation failed",
          errors,
        });
      }
    }

    return prisma.workflow.update({
      where: { id },
      data: {
        name: data.name,
        definition: data.definition,
      },
    });
  }

  async remove(id: string): Promise<Workflow> {
    return prisma.workflow.delete({
      where: { id },
    });
  }

  async execute(
    workflowId: string,
    input?: any,
  ): Promise<{ runId: string; status: string }> {
    // Verify workflow exists
    const workflow = await this.findOne(workflowId);

    // Create a new workflow run
    const run = await prisma.workflowRun.create({
      data: {
        workflowId: workflow.id,
        status: "PENDING",
        input: input || {},
      },
    });

    // Queue the workflow for execution
    await this.workflowsQueue.add("execute-workflow", {
      runId: run.id,
      workflowId: workflow.id,
      definition: workflow.definition,
      input: input || {},
    });

    return {
      runId: run.id,
      status: run.status,
    };
  }
}
