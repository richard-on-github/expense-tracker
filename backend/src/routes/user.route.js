import express from "express";
import { userController } from "../controllers/index.js"; // Assuming you consolidate exports
import { protect, validate } from "../middlewares/index.js";
import { authSchema } from "../utils/joi.schemas.js";

const router = express.Router();

// Public routes
router.post("/register", validate(authSchema), userController.registerUser);
router.post("/login", validate(authSchema), userController.loginUser);

// Private route
router.get("/profile", protect, userController.getMyProfile);

export default router;
