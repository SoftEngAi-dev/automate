import { Injectable, NotFoundException } from "@nestjs/common";
import { prisma } from "@workflow-platform/database";

@Injectable()
export class RunsService {
  async findAll() {
    return prisma.workflowRun.findMany({
      orderBy: { createdAt: "desc" },
      take: 50,
      include: {
        workflow: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
  }

  async findOne(id: string) {
    const run = await prisma.workflowRun.findUnique({
      where: { id },
      include: {
        workflow: true,
      },
    });

    if (!run) {
      throw new NotFoundException(`Workflow run with ID ${id} not found`);
    }

    return run;
  }

  async findByWorkflow(workflowId: string) {
    return prisma.workflowRun.findMany({
      where: { workflowId },
      orderBy: { createdAt: "desc" },
      take: 20,
    });
  }

  async create(workflowId: string, input?: any) {
    return prisma.workflowRun.create({
      data: {
        workflowId,
        status: "PENDING",
        input: input || {},
      },
    });
  }

  async updateStatus(id: string, status: string, output?: any, error?: string) {
    return prisma.workflowRun.update({
      where: { id },
      data: {
        status,
        output,
        ...(error && { output: { error } }),
      },
    });
  }
}
