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

export function authenticate(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  const authorization =
    req.headers.authorization;

  if (!authorization) {
    res.status(401).json({
      success: false,
      message: "Token de acceso requerido.",
    });

    return;
  }

  const [scheme, token] =
    authorization.split(" ");

  if (
    scheme !== "Bearer" ||
    !token
  ) {
    res.status(401).json({
      success: false,
      message:
        "El encabezado Authorization debe utilizar Bearer.",
    });

    return;
  }

  try {
    const payload =
      jwt.verify(
        token,
        env.jwtAccessSecret,
      ) as AccessTokenPayload;

    if (
      !payload.accountId ||
      !payload.profileId ||
      !payload.roleId ||
      !payload.sessionId
    ) {
      res.status(401).json({
        success: false,
        message: "El token no contiene los datos requeridos.",
      });

      return;
    }

    const user: AuthenticatedUser = {
      accountId: payload.accountId,
      profileId: payload.profileId,
      roleId: payload.roleId,
      sessionId: payload.sessionId,
    };

    req.user = user;

    next();
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      res.status(401).json({
        success: false,
        message: "El token de acceso ha expirado.",
      });

      return;
    }

    if (error instanceof jwt.JsonWebTokenError) {
      res.status(401).json({
        success: false,
        message: "El token de acceso no es válido.",
      });

      return;
    }

    res.status(401).json({
      success: false,
      message: "No se pudo validar el token de acceso.",
    });
  }
}