import "dotenv/config";

function getRequiredEnv(
  name: string,
): string {
  const value =
    process.env[name]?.trim();

  if (!value) {
    throw new Error(
      `La variable de entorno ${name} es obligatoria`,
    );
  }

  return value;
}

function getPort(): number {
  const value =
    process.env.PORT?.trim() || "3001";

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
  const value =
    process.env[name]?.trim();

  return value || defaultValue;
}

function getProxyHops(): number {
  const value =
    process.env.TRUST_PROXY_HOPS?.trim() ||
    "0";

  const hops = Number(value);

  if (
    !Number.isInteger(hops) ||
    hops < 0 ||
    hops > 10
  ) {
    throw new Error(
      "La variable TRUST_PROXY_HOPS no es válida",
    );
  }

  return hops;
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

  jwtRefreshSecret: getRequiredEnv(
    "JWT_REFRESH_SECRET",
  ),

  jwtAccessExpiresIn: getOptionalEnv(
    "JWT_ACCESS_EXPIRES_IN",
    "15m",
  ),

  jwtRefreshExpiresIn: getOptionalEnv(
    "JWT_REFRESH_EXPIRES_IN",
    "7d",
  ),

  corsOrigins: getOptionalEnv(
    "CORS_ORIGINS",
    "http://localhost:3000",
  ),

  trustProxyHops: getProxyHops(),

  authServiceUrl: getOptionalEnv(
  "AUTH_SERVICE_URL",
  "http://localhost:3001",
),
};