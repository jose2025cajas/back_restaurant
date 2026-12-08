import type { Prisma } from "@prisma/client";
import { prisma } from "../../config/database.js";
import { Combo } from "../../domain/entities/Combo.js";
import { ComboProduct } from "../../domain/entities/ComboProduct.js";
import type { ComboFavoriteRepository } from "../../domain/repositories/ComboFavoriteRepository.js";

type ComboFavoriteWithCombo = Prisma.ComboFavoriteGetPayload<{
  include: {
    combo: {
      include: {
        comboProducts: true;
      };
    };
  };
}>;

export class PrismaComboFavoriteRepository
  implements ComboFavoriteRepository
{
  private toDomain(favorite: ComboFavoriteWithCombo): Combo {
    const combo = favorite.combo;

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
      products: combo.comboProducts.map((item) =>
        ComboProduct.create({
          id: item.id,
          comboId: item.comboId,
          productId: item.productId,
          quantity: item.quantity,
        }),
      ),
    });
  }

  async findByProfileId(profileId: string): Promise<Combo[]> {
    const favorites = await prisma.comboFavorite.findMany({
      where: { profileId },
      include: {
        combo: {
          include: {
            comboProducts: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return favorites.map((favorite) => this.toDomain(favorite));
  }

  async add(profileId: string, comboId: string): Promise<void> {
    await prisma.comboFavorite.upsert({
      where: {
        profileId_comboId: {
          profileId,
          comboId,
        },
      },
      update: {},
      create: {
        profileId,
        comboId,
      },
    });
  }

  async remove(profileId: string, comboId: string): Promise<void> {
    await prisma.comboFavorite.deleteMany({
      where: {
        profileId,
        comboId,
      },
    });
  }
}