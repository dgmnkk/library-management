import { Router } from "express";
import { login, register } from "../controllers/authController";
import { validate } from "../middleware/validate.middleware";
import { authSchema } from "../schemas/authSchema";

const router = Router();

router.post("/register", validate(authSchema), register);
router.post("/login", validate(authSchema.partial()), login);

export default router;