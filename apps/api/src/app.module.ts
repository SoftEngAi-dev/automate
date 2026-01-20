import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { BullModule } from "@nestjs/bullmq";
import { WorkflowsModule } from "./workflows/workflows.module";
import { RunsModule } from "./runs/runs.module";
import { WorkflowGateway } from "./websocket/workflow.gateway";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    BullModule.forRoot({
      connection: {
        host: process.env.REDIS_HOST || "localhost",
        port: parseInt(process.env.REDIS_PORT || "6379"),
      },
    }),
    WorkflowsModule,
    RunsModule,
  ],
  providers: [WorkflowGateway],
})
export class AppModule {}
