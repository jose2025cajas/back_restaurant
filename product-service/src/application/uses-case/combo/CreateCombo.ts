import type { CreateComboDto } from "../../dto/combo/CreateComboDto.js";
import { ComboValidator } from "../../validators/combo/ComboValidator.js";
import { Combo } from "../../../domain/entities/Combo.js";
import { ComboProduct } from "../../../domain/entities/ComboProduct.js";
import type { ComboRepository } from "../../../domain/repositories/ComboRepository.js";
import type { ProductRepository } from "../../../domain/repositories/ProductRepository.js";

export class CreateCombo {
  constructor(
    private readonly comboRepository: ComboRepository,
    private readonly productRepository: ProductRepository,
  ) {}

  public async execute(
    data: CreateComboDto,
  ): Promise<Combo> {
    ComboValidator.validateCreate(data);

    const existingCombo =
      await this.comboRepository.findByCode(
        data.code.trim(),
      );

    if (existingCombo) {
      throw new Error(
        "Ya existe un combo con ese código.",
      );
    }

    const comboProducts: ComboProduct[] = [];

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
          comboId: "",
          productId: product.id,
          quantity: item.quantity,
        }),
      );
    }

    const comboId = crypto.randomUUID();

    const productsWithComboId =
      comboProducts.map(
        (comboProduct) =>
          ComboProduct.create({
            id: comboProduct.id,
            comboId,
            productId: comboProduct.productId,
            quantity: comboProduct.quantity,
          }),
      );

    const combo = Combo.create({
      id: comboId,
      code: data.code.trim(),
      name: data.name.trim(),
      description: data.description ?? null,
      price: data.price,
      imageUrl: data.imageUrl ?? null,
      isAvailable: true,
      createdAt: new Date(),
      updatedAt: new Date(),
      products: productsWithComboId,
    });

    return this.comboRepository.create(combo);
  }
}