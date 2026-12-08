import type { Session } from "../entities/Session.js";

export interface CreateSessionData {
  accountId: string;
  expiresAt: Date;
}

export interface SessionRepository {
  create(data: CreateSessionData): Promise<Session>;

  findById(id: string): Promise<Session | null>;

  revoke(id: string): Promise<Session>;
}