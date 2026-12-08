import type { UpdateComboDto } from "../../dto/combo/UpdateComboDto.js";
import { ComboValidator } from "../../validators/combo/ComboValidator.js";
import { Combo } from "../../../domain/entities/Combo.js";
import { ComboProduct } from "../../../domain/entities/ComboProduct.js";
import type { ComboRepository } from "../../../domain/repositories/ComboRepository.js";
import type { ProductRepository } from "../../../domain/repositories/ProductRepository.js";

export class UpdateCombo {
  constructor(
    private readonly comboRepository: ComboRepository,
    private readonly productRepository: ProductRepository,
  ) {}

  public async execute(
    id: string,
    data: UpdateComboDto,
  ): Promise<Combo> {
    ComboValidator.validateUpdate(data);

    const combo =
      await this.comboRepository.findById(id);

    if (!combo) {
      throw new Error(
        "El combo no existe.",
      );
    }

    if (data.code !== undefined) {
      const existingCombo =
        await this.comboRepository.findByCode(
          data.code.trim(),
        );

      if (
        existingCombo &&
        existingCombo.id !== combo.id
      ) {
        throw new Error(
          "Ya existe un combo con ese código.",
        );
      }
    }

    let comboProducts = combo.products;

    if (data.products !== undefined) {
      comboProducts = [];

      for (const item of data.products) {
        const product =
          await this.productRepository.findById(
            item.productId,
          );

        if (!product) {
          throw new Error(
            `El producto ${item.productId} no existe.`,
          );
        }

        comboProducts.push(
          ComboProduct.create({
            id: crypto.randomUUID(),
            comboId: combo.id,
            productId: product.id,
            quantity: item.quantity,
          }),
        );
      }
    }

    const updatedCombo = Combo.create({
      id: combo.id,

      code:
        data.code !== undefined
          ? data.code.trim()
          : combo.code,

      name:
        data.name !== undefined
          ? data.name.trim()
          : combo.name,

      description:
        data.description !== undefined
          ? data.description
          : combo.description,

      price:
        data.price !== undefined
          ? data.price
          : combo.price,

      imageUrl:
        data.imageUrl !== undefined
          ? data.imageUrl
          : combo.imageUrl,

      isAvailable:
        data.isAvailable !== undefined
          ? data.isAvailable
          : combo.isAvailable,

      createdAt: combo.createdAt,
      updatedAt: new Date(),

      products: comboProducts,
    });

    return this.comboRepository.update(
      updatedCombo,
    );
  }
}