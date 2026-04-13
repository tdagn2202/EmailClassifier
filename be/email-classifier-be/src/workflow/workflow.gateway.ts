import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayInit,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Logger } from '@nestjs/common';
import { Server, Socket } from 'socket.io'; // Nhớ import Socket

@WebSocketGateway({
  cors: true,
  // namespace: 'workflow', // (Tuỳ chọn) Đặt namespace nếu dự án có nhiều luồng socket khác nhau.
})
export class WorkflowGateway implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private logger: Logger = new Logger('WorkflowGateway');

  afterInit(server: Server) {
    this.logger.log('WebSocket Gateway Initialized');
  }

  handleConnection(client: Socket, ...args: any[]) {
    this.logger.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
  }

  // Hàm phát sự kiện
  emitWorkflowEvent(data: any) {
    // Nếu có namespace, cần truyền đúng namespace khi client lắng nghe
    this.server.emit('workflow-update', data);
  }
}
