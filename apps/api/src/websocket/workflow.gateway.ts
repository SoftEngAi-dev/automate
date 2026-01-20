import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
} from "@nestjs/websockets";
import { Server, Socket } from "socket.io";
import { Logger } from "@nestjs/common";

@WebSocketGateway({
  cors: {
    origin: "*",
  },
})
export class WorkflowGateway {
  @WebSocketServer()
  server: Server;

  private logger = new Logger("WorkflowGateway");

  @SubscribeMessage("subscribe:run")
  handleSubscribeToRun(
    @MessageBody() data: { runId: string },
    @ConnectedSocket() client: Socket,
  ) {
    const room = `run:${data.runId}`;
    client.join(room);
    this.logger.log(`Client ${client.id} subscribed to ${room}`);
    return { event: "subscribed", data: { runId: data.runId } };
  }

  @SubscribeMessage("unsubscribe:run")
  handleUnsubscribeFromRun(
    @MessageBody() data: { runId: string },
    @ConnectedSocket() client: Socket,
  ) {
    const room = `run:${data.runId}`;
    client.leave(room);
    this.logger.log(`Client ${client.id} unsubscribed from ${room}`);
    return { event: "unsubscribed", data: { runId: data.runId } };
  }

  // Server-side methods to emit events
  emitRunStarted(runId: string, data: any) {
    this.server.to(`run:${runId}`).emit("run:started", data);
    this.logger.log(`Emitted run:started for run ${runId}`);
  }

  emitRunUpdated(runId: string, data: any) {
    this.server.to(`run:${runId}`).emit("run:updated", data);
    this.logger.log(`Emitted run:updated for run ${runId}`);
  }

  emitRunCompleted(runId: string, data: any) {
    this.server.to(`run:${runId}`).emit("run:completed", data);
    this.logger.log(`Emitted run:completed for run ${runId}`);
  }

  emitRunFailed(runId: string, data: any) {
    this.server.to(`run:${runId}`).emit("run:failed", data);
    this.logger.log(`Emitted run:failed for run ${runId}`);
  }

  emitNodeStarted(runId: string, data: any) {
    this.server.to(`run:${runId}`).emit("node:started", data);
  }

  emitNodeCompleted(runId: string, data: any) {
    this.server.to(`run:${runId}`).emit("node:completed", data);
  }

  emitNodeFailed(runId: string, data: any) {
    this.server.to(`run:${runId}`).emit("node:failed", data);
  }
}
