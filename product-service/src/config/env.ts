import "dotenv/config";

function getRequiredEnv(name: string): string {
  const value = process.env[name]?.trim();

  if (!value) {
    throw new Error(
      `La variable de entorno ${name} es obligatoria`,
    );
  }

  return value;
}

function getPort(): number {
  const value = process.env.PORT?.trim() || "3002";

  const port = Number(value);

  if (
    !Number.isInteger(port) ||
    port <= 0 ||
    port > 65535
  ) {
    throw new Error(
      "La variable PORT no es válida",
    );
  }

  return port;
}

function getOptionalEnv(
  name: string,
  defaultValue: string,
): string {
  const value = process.env[name]?.trim();

  return value || defaultValue;
}

export const env = {
  nodeEnv: getOptionalEnv(
    "NODE_ENV",
    "development",
  ),

  port: getPort(),

  databaseUrl: getRequiredEnv(
    "DATABASE_URL",
  ),

  jwtAccessSecret: getRequiredEnv(
    "JWT_ACCESS_SECRET",
  ),

  adminRoleId: getRequiredEnv(
  "ADMIN_ROLE_ID",
),

  corsOrigins: getOptionalEnv(
    "CORS_ORIGINS",
    "http://localhost:3000",
  ),
};