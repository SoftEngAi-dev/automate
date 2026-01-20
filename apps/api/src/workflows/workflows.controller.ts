import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from "@nestjs/common";
import { WorkflowsService } from "./workflows.service";
import { CreateWorkflowDto, UpdateWorkflowDto } from "./dto/workflow.dto";

@Controller("workflows")
export class WorkflowsController {
  constructor(private readonly workflowsService: WorkflowsService) {}

  @Get()
  findAll() {
    return this.workflowsService.findAll();
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.workflowsService.findOne(id);
  }

  @Post()
  create(@Body() createWorkflowDto: CreateWorkflowDto) {
    return this.workflowsService.create(createWorkflowDto);
  }

  @Patch(":id")
  update(
    @Param("id") id: string,
    @Body() updateWorkflowDto: UpdateWorkflowDto,
  ) {
    return this.workflowsService.update(id, updateWorkflowDto);
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return this.workflowsService.remove(id);
  }

  @Get(":id/runs")
  getRuns(@Param("id") id: string) {
    return this.workflowsService.getRuns(id);
  }

  @Post(":id/execute")
  async executeWorkflow(@Param("id") id: string, @Body() body: any) {
    return this.workflowsService.execute(id, body);
  }
}
