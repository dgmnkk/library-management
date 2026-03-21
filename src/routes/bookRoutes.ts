import { Router } from "express";
import * as bookController from "../controllers/bookController";
import { authMiddleware } from "../middleware/auth.middleware";
import { requireRole } from "../middleware/role.middleware";
import { validate } from "../middleware/validate.middleware";
import { bookSchema } from "../schemas/bookSchema";

const router = Router();

router.get("/", bookController.getBooks);
router.get("/:id", bookController.getBook);
router.post("/", authMiddleware, requireRole("ADMIN"), validate(bookSchema), bookController.createBook);
router.put("/:id", authMiddleware, requireRole("ADMIN"), validate(bookSchema.partial()), bookController.updateBook);
router.delete("/:id", authMiddleware, requireRole("ADMIN"), bookController.deleteBook);

export default router;
