import type {
  NextFunction,
  Request,
  Response,
} from "express";
import { authenticateOptional } from "./authenticateOptional.js";

export function authenticateRequired(
  request: Request,
  response: Response,
  next: NextFunction,
): void {
  if (!request.headers.authorization) {
    response.status(401).json({
      success: false,
      message: "Debes iniciar sesión para consultar tus pedidos.",
    });
    return;
  }

  authenticateOptional(request, response, next);
}