export interface RefreshToken {
  id: string;
  accountId: string;
  sessionId: string;
  tokenHash: string;
  expiresAt: Date;
  revokedAt?: Date | null;
  createdAt: Date;
}