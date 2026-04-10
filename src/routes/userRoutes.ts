import { Router } from "express";
import * as userController from "../controllers/userController";
import { requireRole } from "../middleware/role.middleware";
import { authMiddleware } from "../middleware/auth.middleware";
import { handleAvatarUpload, processAvatar } from "../middleware/upload.middleware";

const router = Router();

router.get("/me", authMiddleware, userController.getMe);
router.get("/", authMiddleware, requireRole("ADMIN"), userController.getUsers);
router.get("/:id", authMiddleware, requireRole("ADMIN"), userController.getUser);
router.post("/me/avatar", authMiddleware, handleAvatarUpload, processAvatar, userController.uploadAvatar);
router.delete("/me/avatar", authMiddleware, userController.deleteAvatar);

export default router;
