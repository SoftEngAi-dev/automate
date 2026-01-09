import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { WorkflowsService } from './workflows.service';
import { CreateWorkflowDto, UpdateWorkflowDto } from './dto/workflow.dto';

@Controller('workflows')
export class WorkflowsController {
    constructor(
        private readonly workflowsService: WorkflowsService,
        @InjectQueue('workflows') private workflowsQueue: Queue
    ) { }

    @Get()
    findAll() {
        return this.workflowsService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.workflowsService.findOne(id);
    }

    @Post()
    create(@Body() createWorkflowDto: CreateWorkflowDto) {
        return this.workflowsService.create(createWorkflowDto);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() updateWorkflowDto: UpdateWorkflowDto) {
        return this.workflowsService.update(id, updateWorkflowDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.workflowsService.remove(id);
    }

    @Post(':id/trigger')
    async triggerWorkflow(@Param('id') id: string, @Body() body: any) {
        const workflow = await this.workflowsService.findOne(id);
        const job = await this.workflowsQueue.add('execute-workflow', {
            workflowId: workflow.id,
            input: body,
        });
        return {
            message: 'Workflow triggered',
            jobId: job.id,
        };
    }
}
