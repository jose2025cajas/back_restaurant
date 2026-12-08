import { Router } from "express";

import {
  closeTableSessionWithCash,
  listOpenTableSessions,
} from "../../config/container.js";
import { TableSessionController } from "../controllers/TableSessionController.js";
import { authenticateOptional } from "../middlewares/authenticateOptional.js";
import { requireCashierOrAdmin } from "../middlewares/requireCashierOrAdmin.js";
import { openTableSessionFromQr } from "../../config/container.js";
import { setTableSessionNameFromQr } from "../../config/container.js";
import { getTableSessionOrdersFromQr } from "../../config/container.js";

const router = Router();

const controller = new TableSessionController(
  listOpenTableSessions,
  closeTableSessionWithCash,
  openTableSessionFromQr,
  setTableSessionNameFromQr,
  getTableSessionOrdersFromQr,
);

// El QR actúa como identificador público de la mesa para iniciar la visita.
router.post("/scan", controller.openFromQr);
router.patch("/:id/name", controller.setNameFromQr);
router.get("/:id/orders", controller.listOrdersFromQr);

router.get(
  "/open",
  authenticateOptional,
  requireCashierOrAdmin,
  controller.listOpen,
);

router.post(
  "/:id/close",
  authenticateOptional,
  requireCashierOrAdmin,
  controller.closeWithCash,
);

export default router;
