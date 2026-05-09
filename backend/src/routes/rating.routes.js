import { Router } from "express";
import { addRating, editRating } from "../controllers/rating.controller.js";
import { authorize, protect } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { createRatingSchema, updateRatingSchema } from "../validators/rating.validator.js";

const router = Router();

router.post("/", protect, authorize("USER"), validate(createRatingSchema), addRating);
router.put("/:id", protect, authorize("USER"), validate(updateRatingSchema), editRating);

export default router;
