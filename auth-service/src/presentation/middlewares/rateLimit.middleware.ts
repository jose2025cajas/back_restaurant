import rateLimit from "express-rate-limit";

// ==========================================
// RATE LIMIT PARA LOGIN
// ==========================================

export const loginRateLimiter =
  rateLimit({
    windowMs: 15 * 60 * 1000,

    limit: 10,

    standardHeaders: "draft-8",

    legacyHeaders: false,

    message: {
      success: false,
      message:
        "Demasiados intentos de inicio de sesión. Intenta nuevamente más tarde.",
    },
  });

// ==========================================
// RATE LIMIT PARA REFRESH
// ==========================================

export const refreshRateLimiter =
  rateLimit({
    windowMs: 15 * 60 * 1000,

    limit: 30,

    standardHeaders: "draft-8",

    legacyHeaders: false,

    message: {
      success: false,
      message:
        "Demasiadas solicitudes de renovación. Intenta nuevamente más tarde.",
    },
  });

  export const registerRateLimiter =
  rateLimit({
    windowMs: 60 * 60 * 1000,

    limit: 5,

    standardHeaders: "draft-8",

    legacyHeaders: false,

    message: {
      success: false,
      message:
        "Demasiados registros desde esta dirección. Intenta nuevamente más tarde.",
    },
  });