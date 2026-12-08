import "dotenv/config";
import process from "node:process";

function getPort(): number {
  const port = Number(process.env.PORT?.trim() || "3000");

  if (!Number.isInteger(port) || port <= 0 || port > 65535) {
    throw new Error("La variable PORT no es válida.");
  }

  return port;
}

function getRequiredUrl(name: string, defaultValue: string): string {
  const value = process.env[name]?.trim() || defaultValue;

  try {
    new URL(value);
  } catch {
    throw new Error(`La variable ${name} no contiene una URL válida.`);
  }

  return value.replace(/\/+$/, "");
}

export const env = {
  port: getPort(),
  authServiceUrl: getRequiredUrl(
    "AUTH_SERVICE_URL",
    "http://localhost:3001",
  ),
  productServiceUrl: getRequiredUrl(
    "PRODUCT_SERVICE_URL",
    "http://localhost:3002",
  ),
  orderServiceUrl: getRequiredUrl(
    "ORDER_SERVICE_URL",
    "http://localhost:3003",
  ),
  corsOrigins: (process.env.CORS_ORIGINS || "http://localhost:5173")
    .split(",")
    .map((origin: string) => origin.trim())
    .filter(Boolean),
};