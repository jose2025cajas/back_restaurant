import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error(
    "La variable DATABASE_URL no está configurada",
  );
}

const adapter = new PrismaPg({
  connectionString,
});

const prisma = new PrismaClient({
  adapter,
});

const roles = [
  {
    name: "ADMIN",
    description: "Administrador del sistema",
  },
  {
    name: "CAJERO",
    description: "Personal encargado de caja y pagos",
  },
  {
    name: "MOZO",
    description: "Personal encargado de atención al cliente",
  },
  {
    name: "COCINERO",
    description: "Personal encargado de preparación de pedidos",
  },
  {
    name: "CLIENTE",
    description: "Cliente del restaurante",
  },
];

async function main(): Promise<void> {
  console.log("🌱 Iniciando seed de roles...");

  for (const role of roles) {
    await prisma.role.upsert({
      where: {
        name: role.name,
      },
      update: {
        description: role.description,
      },
      create: {
        name: role.name,
        description: role.description,
      },
    });

    console.log(`✅ Rol configurado: ${role.name}`);
  }

  console.log("🌱 Seed completado correctamente");
}

main()
  .catch((error) => {
    console.error("❌ Error ejecutando seed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });