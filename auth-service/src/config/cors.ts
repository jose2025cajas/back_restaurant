import cors from "cors";

import {
  ForbiddenError,
} from "../domain/errors/ForbiddenError.js";

import { env } from "./env.js";

const allowedOrigins =
  env.corsOrigins
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

export const corsMiddleware =
  cors({
    origin(
      origin,
      callback,
    ) {
      // Permitir solicitudes sin Origin,
      // como algunas herramientas backend
      // por ejemplo Postman.
      if (!origin) {
        callback(null, true);
        return;
      }

      if (
        allowedOrigins.includes(origin)
      ) {
        callback(null, true);
        return;
      }

      callback(
        new ForbiddenError(
          "Origen no permitido por CORS",
        ),
      );
    },

    methods: [
      "GET",
      "POST",
      "PUT",
      "PATCH",
      "DELETE",
      "OPTIONS",
    ],

    allowedHeaders: [
      "Content-Type",
      "Authorization",
    ],

    credentials: true,
  });