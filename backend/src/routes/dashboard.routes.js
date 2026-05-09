import { Router } from "express";
import { adminDashboard, storeOwnerDashboard } from "../controllers/dashboard.controller.js";
import { authorize, protect } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/admin/dashboard", protect, authorize("ADMIN"), adminDashboard);
router.get("/store-owner/dashboard", protect, authorize("STORE_OWNER"), storeOwnerDashboard);

export default router;
