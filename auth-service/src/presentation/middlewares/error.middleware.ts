import type {
  NextFunction,
  Request,
  Response,
} from "express";

import {
  ConflictError,
} from "../../domain/errors/ConflictError.js";

import {
  NotFoundError,
} from "../../domain/errors/NotFoundError.js";

import {
  UnauthorizedError,
} from "../../domain/errors/UnauthorizedError.js";

export function errorMiddleware(
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  // ==========================================
  // CONFLICT
  // ==========================================

  if (error instanceof ConflictError) {
    res.status(409).json({
      success: false,
      message: error.message,
    });
    return;
  }

  // ==========================================
  // NOT FOUND
  // ==========================================

  if (error instanceof NotFoundError) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
    return;
  }

  // ==========================================
  // UNAUTHORIZED
  // ==========================================

  if (
    error instanceof UnauthorizedError
  ) {
    res.status(401).json({
      success: false,
      message: error.message,
    });
    return;
  }

  // ==========================================
  // ERROR DESCONOCIDO
  // ==========================================

  console.error(
    "Error no controlado:",
    error,
  );

  res.status(500).json({
    success: false,
    message:
      "Error interno del servidor",
  });
}