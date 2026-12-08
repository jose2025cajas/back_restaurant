import type { Request, Response } from "express";

import { CreateCombo } from "../../application/uses-case/combo/CreateCombo.js";
import { UpdateCombo } from "../../application/uses-case/combo/UpdateCombo.js";
import { ListCombos } from "../../application/uses-case/combo/ListCombos.js";
import { GetComboById } from "../../application/uses-case/combo/GetComboById.js";
import { ChangeComboAvailability } from "../../application/uses-case/combo/ChangeComboAvailability.js";
import type { DeleteCombo } from "../../application/uses-case/combo/DeleteCombo.js";

export class ComboController {
  constructor(
    private readonly createCombo: CreateCombo,
    private readonly updateCombo: UpdateCombo,
    private readonly listCombos: ListCombos,
    private readonly getComboById: GetComboById,
    private readonly changeComboAvailability: ChangeComboAvailability,
    private readonly deleteCombo: DeleteCombo,
  ) {}

  public create = async (
    req: Request,
    res: Response,
  ): Promise<void> => {
    try {
      const combo = await this.createCombo.execute(
        req.body,
      );

      res.status(201).json({
        success: true,
        data: combo,
      });
    } catch (error) {
      this.handleError(error, res);
    }
  };

  public list = async (
    _req: Request,
    res: Response,
  ): Promise<void> => {
    try {
      const combos = await this.listCombos.execute();

      res.status(200).json({
        success: true,
        data: combos,
      });
    } catch (error) {
      this.handleError(error, res);
    }
  };

  public getById = async (
    req: Request,
    res: Response,
  ): Promise<void> => {
    try {
      const id = this.getIdParam(req);

      const combo =
        await this.getComboById.execute(id);

      res.status(200).json({
        success: true,
        data: combo,
      });
    } catch (error) {
      this.handleError(error, res);
    }
  };

  public update = async (
    req: Request,
    res: Response,
  ): Promise<void> => {
    try {
      const id = this.getIdParam(req);

      const combo =
        await this.updateCombo.execute(
          id,
          req.body,
        );

      res.status(200).json({
        success: true,
        data: combo,
      });
    } catch (error) {
      this.handleError(error, res);
    }
  };

  public changeAvailability = async (
    req: Request,
    res: Response,
  ): Promise<void> => {
    try {
      const id = this.getIdParam(req);

      const { isAvailable } = req.body;

      if (typeof isAvailable !== "boolean") {
        throw new Error(
          "El campo isAvailable debe ser booleano.",
        );
      }

      const combo =
        await this.changeComboAvailability.execute(
          id,
          isAvailable,
        );

      res.status(200).json({
        success: true,
        data: combo,
      });
    } catch (error) {
      this.handleError(error, res);
    }
  };

  private getIdParam(req: Request): string {
    const { id } = req.params;

    if (typeof id !== "string" || !id.trim()) {
      throw new Error(
        "El ID del combo es obligatorio.",
      );
    }

    return id;
  }

  public delete = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const id = this.getIdParam(req);

    await this.deleteCombo.execute(id);

    res.status(204).send();
  } catch (error) {
    this.handleError(error, res);
  }
};

  private handleError(
    error: unknown,
    res: Response,
  ): void {
    if (error instanceof Error) {
      const message = error.message;

      if (
        message.includes("no existe") ||
        message.includes("No existe")
      ) {
        res.status(404).json({
          success: false,
          message,
        });
        return;
      }

      if (message.includes("Ya existe")) {
        res.status(409).json({
          success: false,
          message,
        });
        return;
      }

      res.status(400).json({
        success: false,
        message,
      });

      return;
    }

    res.status(500).json({
      success: false,
      message: "Error interno del servidor.",
    });
  }
}