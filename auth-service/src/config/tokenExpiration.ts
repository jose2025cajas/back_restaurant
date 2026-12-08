import { env } from "./env.js";

function parseDurationToMilliseconds(
  duration: string,
): number {
  const match = duration
    .trim()
    .match(/^(\d+)([smhd])$/i);

  if (!match) {
    throw new Error(
      `Duración JWT inválida: ${duration}`,
    );
  }

  const valueText = match[1];
  const unitText = match[2];

  if (
    valueText === undefined ||
    unitText === undefined
  ) {
    throw new Error(
      `Duración JWT inválida: ${duration}`,
    );
  }

  const value = Number(valueText);
  const unit = unitText.toLowerCase();

  const multipliers: Record<string, number> = {
    s: 1000,
    m: 60 * 1000,
    h: 60 * 60 * 1000,
    d: 24 * 60 * 60 * 1000,
  };

  const multiplier = multipliers[unit];

  if (multiplier === undefined) {
    throw new Error(
      `Unidad de duración JWT inválida: ${unit}`,
    );
  }

  return value * multiplier;
}

export function getRefreshTokenExpiration(): Date {
  const milliseconds =
    parseDurationToMilliseconds(
      env.jwtRefreshExpiresIn,
    );

  return new Date(
    Date.now() + milliseconds,
  );
}