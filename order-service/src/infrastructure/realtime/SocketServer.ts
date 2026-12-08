import type { Server as SocketIOServer } from "socket.io";

let socketServer: SocketIOServer | null = null;

export function setSocketServer(server: SocketIOServer): void {
  socketServer = server;
}

export function getSocketServer(): SocketIOServer | null {
  return socketServer;
}