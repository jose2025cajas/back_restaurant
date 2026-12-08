import type { Request, Response } from "express";

import { CreateCategory } from "../../application/uses-case/category/CreateCategory.js";
import { UpdateCategory } from "../../application/uses-case/category/UpdateCategory.js";
import { ListCategories } from "../../application/uses-case/category/ListCategories.js";
import { GetCategoryById } from "../../application/uses-case/category/GetCategoryById.js";
import type { DeleteCategory } from "../../application/uses-case/category/DeleteCategory.js";
import { ListCategoriesWithProducts } from "../../application/uses-case/category/ListCategoriesWithProducts.js";


export class CategoryController {
  constructor(
    private readonly createCategory: CreateCategory,
    private readonly updateCategory: UpdateCategory,
    private readonly listCategories: ListCategories,
    private readonly getCategoryById: GetCategoryById,
    private readonly deleteCategory: DeleteCategory,
    private readonly listCategoriesWithProducts: ListCategoriesWithProducts,
  ) {}


  public listWithProducts = async (
  _req: Request,
  res: Response,
): Promise<void> => {
  try {
    const catalog = await this.listCategoriesWithProducts.execute();

    res.status(200).json({
      success: true,
      data: catalog.map(({ category, products }) => ({
        id: category.id,
        name: category.name,
        description: category.description,
        imageUrl: category.imageUrl,
        isActive: category.isActive,
        createdAt: category.createdAt,
        updatedAt: category.updatedAt,
        products: products.map((product) => ({
          id: product.id,
          code: product.code,
          categoryId: product.categoryId,
          name: product.name,
          description: product.description ?? null,
          price: product.price,
          imageUrl: product.imageUrl ?? null,
          isAvailable: product.isAvailable,
          createdAt: product.createdAt,
          updatedAt: product.updatedAt,
        })),
      })),
    });
  } catch (error) {
    this.handleError(error, res);
  }
};

  public create = async (
    req: Request,
    res: Response,
  ): Promise<void> => {
    try {
      const category = await this.createCategory.execute(req.body);

      res.status(201).json({
        success: true,
        data: category,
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
      const categories = await this.listCategories.execute();

      res.status(200).json({
        success: true,
        data: categories,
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

      const category =
        await this.getCategoryById.execute(id);

      res.status(200).json({
        success: true,
        data: category,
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

      const category =
        await this.updateCategory.execute(
          id,
          req.body,
        );

      res.status(200).json({
        success: true,
        data: category,
      });
    } catch (error) {
      this.handleError(error, res);
    }
  };

  private getIdParam(req: Request): string {
    const { id } = req.params;

    if (typeof id !== "string" || !id.trim()) {
      throw new Error(
        "El ID de la categoría es obligatorio.",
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

    await this.deleteCategory.execute(id);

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

      if (
        message.includes("ID") ||
        message.includes("obligatorio")
      ) {
        res.status(400).json({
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