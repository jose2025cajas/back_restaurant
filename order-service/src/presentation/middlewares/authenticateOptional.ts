import type {
  NextFunction,
  Request,
  Response,
} from "express";
import jwt from "jsonwebtoken";
import { env } from "../../config/env.js";
import type { AuthenticatedUser } from "./auth.types.js";

interface AccessTokenPayload {
  accountId: string;
  profileId: string;
  roleId: string;
  sessionId: string;
}

export function authenticateOptional(
  request: Request,
  response: Response,
  next: NextFunction,
): void {
  const authorization = request.headers.authorization;

  if (!authorization) {
    next();
    return;
  }

  const [scheme, token, extra] = authorization.split(" ");

  if (scheme !== "Bearer" || !token || extra) {
    response.status(401).json({
      success: false,
      message: "El encabezado Authorization debe usar Bearer.",
    });
    return;
  }

  try {
    const payload = jwt.verify(token, env.jwtAccessSecret);

    if (
      typeof payload === "string" ||
      !("accountId" in payload) ||
      !("profileId" in payload) ||
      !("roleId" in payload) ||
      !("sessionId" in payload)
    ) {
      response.status(401).json({
        success: false,
        message: "El token no contiene los datos requeridos.",
      });
      return;
    }

    const user: AuthenticatedUser = {
      accountId: String(payload.accountId),
      profileId: String(payload.profileId),
      roleId: String(payload.roleId),
      sessionId: String(payload.sessionId),
    };

    request.user = user;
    next();
  } catch {
    response.status(401).json({
      success: false,
      message: "El token de acceso no es válido o ha expirado.",
    });
  }
}