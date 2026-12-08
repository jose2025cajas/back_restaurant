import type { Combo as PrismaCombo } from "@prisma/client";

import { prisma } from "../../config/database.js";
import { Combo } from "../../domain/entities/Combo.js";
import { ComboProduct } from "../../domain/entities/ComboProduct.js";
import type { ComboRepository } from "../../domain/repositories/ComboRepository.js";

export class PrismaComboRepository
  implements ComboRepository
{
  private toDomain(
    combo: PrismaCombo & {
      comboProducts: {
        id: string;
        comboId: string;
        productId: string;
        quantity: number;
      }[];
    },
  ): Combo {
    const products = combo.comboProducts.map(
      (comboProduct) =>
        ComboProduct.create({
          id: comboProduct.id,
          comboId: comboProduct.comboId,
          productId: comboProduct.productId,
          quantity: comboProduct.quantity,
        }),
    );

    return Combo.create({
      id: combo.id,
      code: combo.code,
      name: combo.name,
      description: combo.description,
      price: Number(combo.price),
      imageUrl: combo.imageUrl,
      isAvailable: combo.isAvailable,
      createdAt: combo.createdAt,
      updatedAt: combo.updatedAt,
      products,
    });
  }

  async findAll(): Promise<Combo[]> {
    const combos =
      await prisma.combo.findMany({
        include: {
          comboProducts: true,
        },
        orderBy: {
          name: "asc",
        },
      });

    return combos.map(
      (combo) => this.toDomain(combo),
    );
  }

  async findAllAvailable(): Promise<Combo[]> {
    const combos =
      await prisma.combo.findMany({
        where: {
          isAvailable: true,
        },
        include: {
          comboProducts: true,
        },
        orderBy: {
          name: "asc",
        },
      });

    return combos.map(
      (combo) => this.toDomain(combo),
    );
  }

  async findById(
    id: string,
  ): Promise<Combo | null> {
    const combo =
      await prisma.combo.findUnique({
        where: {
          id,
        },
        include: {
          comboProducts: true,
        },
      });

    if (!combo) {
      return null;
    }

    return this.toDomain(combo);
  }

  async findByCode(
    code: string,
  ): Promise<Combo | null> {
    const combo =
      await prisma.combo.findUnique({
        where: {
          code,
        },
        include: {
          comboProducts: true,
        },
      });

    if (!combo) {
      return null;
    }

    return this.toDomain(combo);
  }

  async create(
    combo: Combo,
  ): Promise<Combo> {
    const created =
      await prisma.combo.create({
        data: {
          id: combo.id,
          code: combo.code,
          name: combo.name,
          description: combo.description ?? null,
          price: combo.price,
          imageUrl: combo.imageUrl ?? null,
          isAvailable: combo.isAvailable,

          comboProducts: {
            create: combo.products.map(
              (product) => ({
                id: product.id,
                productId: product.productId,
                quantity: product.quantity,
              }),
            ),
          },
        },

        include: {
          comboProducts: true,
        },
      });

    return this.toDomain(created);
  }

  async update(
    combo: Combo,
  ): Promise<Combo> {
    const updated =
      await prisma.$transaction(
        async (transaction) => {
          await transaction.combo.update({
            where: {
              id: combo.id,
            },
            data: {
              code: combo.code,
              name: combo.name,
              description:
                combo.description ?? null,
              price: combo.price,
              imageUrl:
                combo.imageUrl ?? null,
              isAvailable:
                combo.isAvailable,
            },
          });

          await transaction.comboProduct.deleteMany({
            where: {
              comboId: combo.id,
            },
          });

          if (combo.products.length > 0) {
            await transaction.comboProduct.createMany({
              data: combo.products.map(
                (product) => ({
                  id: product.id,
                  comboId: combo.id,
                  productId: product.productId,
                  quantity: product.quantity,
                }),
              ),
            });
          }

          return transaction.combo.findUniqueOrThrow({
            where: {
              id: combo.id,
            },
            include: {
              comboProducts: true,
            },
          });
        },
      );

    return this.toDomain(updated);
  }

  async updateAvailability(
    id: string,
    isAvailable: boolean,
  ): Promise<Combo> {
    const updated =
      await prisma.combo.update({
        where: {
          id,
        },
        data: {
          isAvailable,
        },
        include: {
          comboProducts: true,
        },
      });

    return this.toDomain(updated);
  }

  async delete(
    id: string,
  ): Promise<void> {
    await prisma.combo.delete({
      where: {
        id,
      },
    });
  }
}