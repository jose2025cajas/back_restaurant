import type { Request, Response } from "express";

import { CreateProduct } from "../../application/uses-case/product/CreateProduct.js";
import { UpdateProduct } from "../../application/uses-case/product/UpdateProduct.js";
import { ListProducts } from "../../application/uses-case/product/ListProducts.js";
import { GetProductById } from "../../application/uses-case/product/GetProductById.js";
import { ChangeProductAvailability } from "../../application/uses-case/product/ChangeProductAvailability.js";
import { DeleteProduct } from "../../application/uses-case/product/DeleteProduct.js";

export class ProductController {
  constructor(
    private readonly createProduct: CreateProduct,
    private readonly updateProduct: UpdateProduct,
    private readonly listProducts: ListProducts,
    private readonly getProductById: GetProductById,
    private readonly changeProductAvailability: ChangeProductAvailability,
    private readonly deleteProduct: DeleteProduct,
  ) {}

  public create = async (
    req: Request,
    res: Response,
  ): Promise<void> => {
    try {
      const product = await this.createProduct.execute(
        req.body,
      );

      res.status(201).json({
        success: true,
        data: product,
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
      const products = await this.listProducts.execute();

      res.status(200).json({
        success: true,
        data: products,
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

      const product =
        await this.getProductById.execute(id);

      res.status(200).json({
        success: true,
        data: product,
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

      const product =
        await this.updateProduct.execute(
          id,
          req.body,
        );

      res.status(200).json({
        success: true,
        data: product,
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

      const product =
        await this.changeProductAvailability.execute(
          id,
          isAvailable,
        );

      res.status(200).json({
        success: true,
        data: product,
      });
    } catch (error) {
      this.handleError(error, res);
    }
  };

  public delete = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const id = this.getIdParam(req);

    await this.deleteProduct.execute(id);

    res.status(204).send();
  } catch (error) {
    this.handleError(error, res);
  }
};

  private getIdParam(req: Request): string {
    const { id } = req.params;

    if (typeof id !== "string" || !id.trim()) {
      throw new Error(
        "El ID del producto es obligatorio.",
      );
    }

    return id;
  }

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