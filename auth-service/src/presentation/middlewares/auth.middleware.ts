import type {
  NextFunction,
  Request,
  Response,
} from "express";

import { JwtTokenService } from "../../infrastructure/security/JwtTokenService.js";
import { PrismaSessionRepository } from "../../infrastructure/repositories/PrismaSessionRepository.js";
import { PrismaAccountRepository } from "../../infrastructure/repositories/PrismaAccountRepository.js";

const tokenService =
  new JwtTokenService();

const sessionRepository =
  new PrismaSessionRepository();

const accountRepository =
  new PrismaAccountRepository();

export interface AuthenticatedRequest
  extends Request {
  user?: {
    accountId: string;
    profileId: string;
    roleId: string;
    sessionId: string;
  };
}

export async function authMiddleware(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    // ==========================================
    // OBTENER AUTHORIZATION HEADER
    // ==========================================

    const authorization =
      req.headers.authorization;

    if (!authorization) {
      res.status(401).json({
        success: false,
        message:
          "Token de acceso requerido",
      });
      return;
    }

    // ==========================================
    // VALIDAR FORMATO BEARER
    // ==========================================

    const [scheme, token] =
      authorization.split(" ");

    if (
      scheme !== "Bearer" ||
      !token
    ) {
      res.status(401).json({
        success: false,
        message:
          "Formato de autorización inválido",
      });
      return;
    }

    // ==========================================
    // VALIDAR ACCESS TOKEN
    // ==========================================

    const payload =
      tokenService.verifyAccessToken(
        token,
      );

    // ==========================================
    // BUSCAR SESIÓN
    // ==========================================

    const session =
      await sessionRepository.findById(
        payload.sessionId,
      );

    if (!session) {
      res.status(401).json({
        success: false,
        message:
          "Sesión no encontrada",
      });
      return;
    }

    // ==========================================
    // VALIDAR SESIÓN REVOCADA
    // ==========================================

    if (session.revokedAt) {
      res.status(401).json({
        success: false,
        message:
          "La sesión ha sido cerrada",
      });
      return;
    }

    // ==========================================
    // VALIDAR EXPIRACIÓN DE SESIÓN
    // ==========================================

    if (
      session.expiresAt <= new Date()
    ) {
      res.status(401).json({
        success: false,
        message:
          "La sesión ha expirado",
      });
      return;
    }

    // ==========================================
    // VALIDAR RELACIÓN SESIÓN / CUENTA
    // ==========================================

    if (
      session.accountId !==
      payload.accountId
    ) {
      res.status(401).json({
        success: false,
        message:
          "Sesión inválida",
      });
      return;
    }

    // ==========================================
    // BUSCAR CUENTA
    // ==========================================

    const account =
      await accountRepository.findById(
        payload.accountId,
      );

    if (!account) {
      res.status(401).json({
        success: false,
        message:
          "Cuenta no encontrada",
      });
      return;
    }

    // ==========================================
    // VALIDAR ESTADO DE CUENTA
    // ==========================================

    if (
      account.status !== "ACTIVE"
    ) {
      res.status(401).json({
        success: false,
        message:
          "La cuenta no está activa",
      });
      return;
    }

    // ==========================================
    // ESTABLECER USUARIO AUTENTICADO
    // ==========================================

    req.user = {
      accountId: payload.accountId,
      profileId: payload.profileId,
      roleId: payload.roleId,
      sessionId: payload.sessionId,
    };

    // ==========================================
    // CONTINUAR
    // ==========================================

    next();
  } catch {
    res.status(401).json({
      success: false,
      message:
        "Token de acceso inválido o expirado",
    });
  }
}