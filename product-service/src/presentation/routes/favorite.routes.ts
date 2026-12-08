import { Router } from "express";
import { FavoriteController } from "../controllers/FavoriteController.js";
import { authenticate } from "../middlewares/authenticate.js";

const router = Router();
const controller = new FavoriteController();

router.use(authenticate);

router.get("/me", controller.listMine);

router.put("/combos/:comboId", controller.addCombo);
router.delete("/combos/:comboId", controller.removeCombo);

router.put("/:productId", controller.add);
router.delete("/:productId", controller.remove);

export default router;