import { Router } from "express";
import * as userController from "../controllers/userController";
import { requireRole } from "../middleware/role.middleware";
import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();

router.get("/me", authMiddleware, userController.getMe);
router.get("/", authMiddleware, requireRole("ADMIN"), userController.getUsers);
router.get("/:id", authMiddleware, requireRole("ADMIN"), userController.getUser);


export default router;
