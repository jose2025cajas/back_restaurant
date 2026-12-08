import type { Request, Response } from "express";

import type { CloseTableSessionWithCash } from "../../application/uses-case/CloseTableSessionWithCash.js";
import type { ListOpenTableSessions } from "../../application/uses-case/ListOpenTableSessions.js";
import type { OpenTableSessionFromQr } from "../../application/uses-case/OpenTableSessionFromQr.js";
import { openTableSessionFromQrSchema } from "../validators/OpenTableSessionFromQrValidator.js";
import type { SetTableSessionNameFromQr } from "../../application/uses-case/SetTableSessionNameFromQr.js";
import type { GetTableSessionOrdersFromQr } from "../../application/uses-case/GetTableSessionOrdersFromQr.js";
import { setTableSessionNameSchema } from "../validators/SetTableSessionNameValidator.js";

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export class TableSessionController {
  constructor(
    private readonly listOpenSessions: ListOpenTableSessions,
    private readonly closeSessionWithCash: CloseTableSessionWithCash,
    private readonly openSessionFromQr: OpenTableSessionFromQr,
    private readonly setSessionNameFromQr: SetTableSessionNameFromQr,
    private readonly getSessionOrdersFromQr: GetTableSessionOrdersFromQr,
  ) {}

  listOrdersFromQr = async (
    request: Request,
    response: Response,
  ): Promise<void> => {
    const sessionId = request.params.id;
    const tableQrToken = request.query.tableQrToken;
    if (typeof sessionId !== "string" || !UUID_PATTERN.test(sessionId)) {
      response.status(400).json({ success: false, message: "El ID de sesión no es válido." });
      return;
    }
    if (typeof tableQrToken !== "string" || !UUID_PATTERN.test(tableQrToken)) {
      response.status(400).json({ success: false, message: "El token QR no es válido." });
      return;
    }
    try {
      const session = await this.getSessionOrdersFromQr.execute(sessionId, tableQrToken);
      response.status(200).json({ success: true, data: session });
    } catch (error) {
      response.status(404).json({
        success: false,
        message: error instanceof Error ? error.message : "No se pudieron consultar los pedidos de la mesa.",
      });
    }
  };

  setNameFromQr = async (
    request: Request,
    response: Response,
  ): Promise<void> => {
    const sessionId = request.params.id;
    if (typeof sessionId !== "string" || !UUID_PATTERN.test(sessionId)) {
      response.status(400).json({ success: false, message: "El ID de sesión no es válido." });
      return;
    }

    const validation = setTableSessionNameSchema.safeParse(request.body);
    if (!validation.success) {
      response.status(400).json({
        success: false,
        message: "El nombre de la sesión no es válido.",
        errors: validation.error.flatten(),
      });
      return;
    }

    try {
      const session = await this.setSessionNameFromQr.execute({
        sessionId,
        ...validation.data,
      });
      response.status(200).json({
        success: true,
        message: "Nombre de la sesión guardado.",
        data: session,
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "";
      const status = message.includes("entre 2 y 150") ? 400 : 404;
      response.status(status).json({ success: false, message });
    }
  };

  openFromQr = async (
    request: Request,
    response: Response,
  ): Promise<void> => {
    const validation = openTableSessionFromQrSchema.safeParse(request.body);
    if (!validation.success) {
      response.status(400).json({
        success: false,
        message: "El token del QR no es válido.",
        errors: validation.error.flatten(),
      });
      return;
    }

    try {
      const session = await this.openSessionFromQr.execute(
        validation.data.tableQrToken,
      );
      response.status(200).json({
        success: true,
        message: "Mesa identificada y sesión abierta.",
        data: session,
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "";
      const status = message.includes("inactiva") ? 409 : 404;
      response.status(status).json({ success: false, message });
    }
  };

  listOpen = async (
    _request: Request,
    response: Response,
  ): Promise<void> => {
    try {
      const sessions = await this.listOpenSessions.execute();

      response.status(200).json({
        success: true,
        data: sessions,
      });
    } catch {
      response.status(500).json({
        success: false,
        message: "No se pudieron obtener las sesiones abiertas.",
      });
    }
  };

  closeWithCash = async (
    request: Request,
    response: Response,
  ): Promise<void> => {
    const sessionId = request.params.id;
    const closedByProfileId = request.user?.profileId;

    if (
      typeof sessionId !== "string" ||
      !UUID_PATTERN.test(sessionId)
    ) {
      response.status(400).json({
        success: false,
        message: "El ID de la sesión no es válido.",
      });
      return;
    }

    if (!closedByProfileId) {
      response.status(401).json({
        success: false,
        message: "Debes iniciar sesión para cerrar la mesa.",
      });
      return;
    }

    try {
      const session = await this.closeSessionWithCash.execute(
        sessionId,
        closedByProfileId,
      );

      response.status(200).json({
        success: true,
        message: "Pago registrado y sesión de mesa cerrada.",
        data: session,
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "";

      if (message === "La sesión de mesa no existe.") {
        response.status(404).json({
          success: false,
          message,
        });
        return;
      }

      if (message.includes("ya está cerrada") ||
          message.includes("ya fue cerrada")) {
        response.status(409).json({
          success: false,
          message,
        });
        return;
      }

      if (message.includes("sin pedidos")) {
        response.status(422).json({
          success: false,
          message,
        });
        return;
      }

      response.status(500).json({
        success: false,
        message: "No se pudo cerrar la sesión de mesa.",
      });
    }
  };
}
