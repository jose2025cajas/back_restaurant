import {
  PrismaClient,
} from "@prisma/client";

import {
  PrismaPg,
} from "@prisma/adapter-pg";

import { env } from "../src/config/env.js";

const adapter = new PrismaPg({
  connectionString: env.databaseUrl,
});

const prisma = new PrismaClient({
  adapter,
});

async function main() {
  console.log(
    "🌱 Iniciando seed de product-service...",
  );

  // =========================================================
  // CATEGORÍAS
  // =========================================================

  const entradas = await prisma.category.upsert({
    where: {
      name: "Entradas",
    },
    update: {},
    create: {
      name: "Entradas",
      description:
        "Entradas y acompañamientos.",
    },
  });

  const chaufas = await prisma.category.upsert({
    where: {
      name: "Chaufas",
    },
    update: {},
    create: {
      name: "Chaufas",
      description:
        "Platos de arroz chaufa.",
    },
  });

  const tallarines = await prisma.category.upsert({
    where: {
      name: "Tallarines",
    },
    update: {},
    create: {
      name: "Tallarines",
      description:
        "Tallarines preparados al estilo chifa.",
    },
  });

  const platos = await prisma.category.upsert({
    where: {
      name: "Platos",
    },
    update: {},
    create: {
      name: "Platos",
      description:
        "Platos principales de la carta.",
    },
  });

  const bebidas = await prisma.category.upsert({
    where: {
      name: "Bebidas",
    },
    update: {},
    create: {
      name: "Bebidas",
      description:
        "Bebidas frías y calientes.",
    },
  });

  // =========================================================
  // PRODUCTOS
  // =========================================================

  const wantanFrito =
    await prisma.product.upsert({
      where: {
        code: "WAN-FRITO",
      },
      update: {
        categoryId: entradas.id,
        name: "Wantán Frito",
        description:
          "Wantanes fritos acompañados de salsa.",
        price: 8.00,
        isAvailable: true,
      },
      create: {
        code: "WAN-FRITO",
        categoryId: entradas.id,
        name: "Wantán Frito",
        description:
          "Wantanes fritos acompañados de salsa.",
        price: 8.00,
      },
    });

  const chaufaPollo =
    await prisma.product.upsert({
      where: {
        code: "CHA-POLLO",
      },
      update: {
        categoryId: chaufas.id,
        name: "Chaufa de Pollo",
        description:
          "Arroz chaufa preparado con pollo.",
        price: 15.00,
        isAvailable: true,
      },
      create: {
        code: "CHA-POLLO",
        categoryId: chaufas.id,
        name: "Chaufa de Pollo",
        description:
          "Arroz chaufa preparado con pollo.",
        price: 15.00,
      },
    });

  const chaufaCarne =
    await prisma.product.upsert({
      where: {
        code: "CHA-CARNE",
      },
      update: {
        categoryId: chaufas.id,
        name: "Chaufa de Carne",
        description:
          "Arroz chaufa preparado con carne.",
        price: 17.00,
        isAvailable: true,
      },
      create: {
        code: "CHA-CARNE",
        categoryId: chaufas.id,
        name: "Chaufa de Carne",
        description:
          "Arroz chaufa preparado con carne.",
        price: 17.00,
      },
    });

  const tallarinPollo =
    await prisma.product.upsert({
      where: {
        code: "TAL-POLLO",
      },
      update: {
        categoryId: tallarines.id,
        name: "Tallarín Saltado de Pollo",
        description:
          "Tallarines salteados con pollo y verduras.",
        price: 16.00,
        isAvailable: true,
      },
      create: {
        code: "TAL-POLLO",
        categoryId: tallarines.id,
        name: "Tallarín Saltado de Pollo",
        description:
          "Tallarines salteados con pollo y verduras.",
        price: 16.00,
      },
    });

  const polloChiJauKay =
    await prisma.product.upsert({
      where: {
        code: "POL-CHI-JAU-KAY",
      },
      update: {
        categoryId: platos.id,
        name: "Pollo Chi Jau Kay",
        description:
          "Pollo acompañado de salsa especial.",
        price: 18.00,
        isAvailable: true,
      },
      create: {
        code: "POL-CHI-JAU-KAY",
        categoryId: platos.id,
        name: "Pollo Chi Jau Kay",
        description:
          "Pollo acompañado de salsa especial.",
        price: 18.00,
      },
    });

  const gaseosa =
    await prisma.product.upsert({
      where: {
        code: "BEB-GASEOSA",
      },
      update: {
        categoryId: bebidas.id,
        name: "Gaseosa Personal",
        description:
          "Gaseosa en presentación personal.",
        price: 4.00,
        isAvailable: true,
      },
      create: {
        code: "BEB-GASEOSA",
        categoryId: bebidas.id,
        name: "Gaseosa Personal",
        description:
          "Gaseosa en presentación personal.",
        price: 4.00,
      },
    });

  // =========================================================
  // COMBO
  // =========================================================


const combo =
  await prisma.combo.upsert({
    where: {
      code: "COMBO-CHIFA",
    },
    update: {
      name: "Combo Chifa",
      description:
        "Chaufa de pollo, wantán frito y gaseosa.",
      price: 24.00,
      isAvailable: true,
    },
    create: {
      code: "COMBO-CHIFA",
      name: "Combo Chifa",
      description:
        "Chaufa de pollo, wantán frito y gaseosa.",
      price: 24.00,
    },
  });


  // =========================================================
  // PRODUCTOS DEL COMBO
  // =========================================================

  await prisma.comboProduct.upsert({
    where: {
      comboId_productId: {
        comboId: combo.id,
        productId: chaufaPollo.id,
      },
    },
    update: {
      quantity: 1,
    },
    create: {
      comboId: combo.id,
      productId: chaufaPollo.id,
      quantity: 1,
    },
  });

  await prisma.comboProduct.upsert({
    where: {
      comboId_productId: {
        comboId: combo.id,
        productId: wantanFrito.id,
      },
    },
    update: {
      quantity: 1,
    },
    create: {
      comboId: combo.id,
      productId: wantanFrito.id,
      quantity: 1,
    },
  });

  await prisma.comboProduct.upsert({
    where: {
      comboId_productId: {
        comboId: combo.id,
        productId: gaseosa.id,
      },
    },
    update: {
      quantity: 1,
    },
    create: {
      comboId: combo.id,
      productId: gaseosa.id,
      quantity: 1,
    },
  });

  console.log(
    "✅ Categorías creadas/actualizadas:",
    5,
  );

  console.log(
    "✅ Productos creados/actualizados:",
    6,
  );

  console.log(
    "✅ Combo creado/actualizado:",
    combo.name,
  );

  console.log(
    "🌱 Seed ejecutado correctamente.",
  );
}

main()
  .catch((error) => {
    console.error(
      "❌ Error ejecutando seed:",
      error,
    );

    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });