import "dotenv/config";

const port = Number(process.env.PORT?.trim() || "3003");
const databaseUrl = process.env.DATABASE_URL?.trim();
const jwtAccessSecret = process.env.JWT_ACCESS_SECRET?.trim();
const adminRoleId = process.env.ADMIN_ROLE_ID?.trim();
const cashierRoleId = process.env.CASHIER_ROLE_ID?.trim() || "";

if (!adminRoleId) {
  throw new Error("La variable ADMIN_ROLE_ID es obligatoria.");
}

if (!jwtAccessSecret) {
  throw new Error("La variable JWT_ACCESS_SECRET es obligatoria.");
}

if (!Number.isInteger(port) || port <= 0 || port > 65535) {
  throw new Error("La variable PORT no es válida.");
}

if (!databaseUrl) {
  throw new Error("La variable DATABASE_URL es obligatoria.");
}

export const env = {
  nodeEnv: process.env.NODE_ENV?.trim() || "development",
  port,
  jwtAccessSecret,
  databaseUrl,
  adminRoleId,
  corsOrigins: process.env.CORS_ORIGINS?.trim() || "http://localhost:3000",
  productServiceUrl:
  process.env.PRODUCT_SERVICE_URL?.trim() || "http://localhost:3002",

  authServiceUrl: process.env.AUTH_SERVICE_URL?.trim() || "http://localhost:3001",
  cashierRoleId,
};
