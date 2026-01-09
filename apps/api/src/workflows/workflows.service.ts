import { Injectable, NotFoundException } from '@nestjs/common';
import { prisma } from '@workflow-platform/database';
import { CreateWorkflowDto, UpdateWorkflowDto } from './dto/workflow.dto';

@Injectable()
export class WorkflowsService {
    async findAll() {
        return prisma.workflow.findMany({
            orderBy: { createdAt: 'desc' },
        });
    }

    async findOne(id: string) {
        const workflow = await prisma.workflow.findUnique({
            where: { id },
            include: { runs: true },
        });
        if (!workflow) {
            throw new NotFoundException(`Workflow with ID ${id} not found`);
        }
        return workflow;
    }

    async create(data: CreateWorkflowDto) {
        return prisma.workflow.create({
            data: {
                name: data.name,
                definition: data.definition,
            },
        });
    }

    async update(id: string, data: UpdateWorkflowDto) {
        return prisma.workflow.update({
            where: { id },
            data: {
                name: data.name,
                definition: data.definition,
            },
        });
    }

    async remove(id: string) {
        return prisma.workflow.delete({
            where: { id },
        });
    }
}
