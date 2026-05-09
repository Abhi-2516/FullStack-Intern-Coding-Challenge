import { Router } from "express";
import { createUser, listUsers, passwordUpdate, userDetail } from "../controllers/user.controller.js";
import { authorize, protect } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { createUserSchema, updatePasswordSchema } from "../validators/user.validator.js";

const router = Router();

router.get("/", protect, authorize("ADMIN"), listUsers);
router.get("/:id", protect, authorize("ADMIN"), userDetail);
router.post("/", protect, authorize("ADMIN"), validate(createUserSchema), createUser);
router.put("/update-password", protect, validate(updatePasswordSchema), passwordUpdate);

export default router;
