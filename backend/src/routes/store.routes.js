import { Router } from "express";
import { addStore, listStores, storeDetail } from "../controllers/store.controller.js";
import { authorize, protect } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { createStoreSchema } from "../validators/store.validator.js";

const router = Router();

router.get("/", protect, listStores);
router.get("/:id", protect, storeDetail);
router.post("/", protect, authorize("ADMIN"), validate(createStoreSchema), addStore);

export default router;
