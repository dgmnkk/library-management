import { Router } from "express";
import { login, register, requestPasswordReset, resetPassword } from "../controllers/authController";
import { validate } from "../middleware/validate.middleware";
import { authSchema, requestPasswordResetSchema, resetPasswordSchema } from "../schemas/authSchema";

const router = Router();

router.post("/register", validate(authSchema), register);
router.post("/login", validate(authSchema.partial()), login);
router.post("/request-password-reset", validate(requestPasswordResetSchema), requestPasswordReset);
router.post("/reset-password", validate(resetPasswordSchema), resetPassword);

export default router;