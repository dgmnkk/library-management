import { Router } from "express";
import * as loanController from "../controllers/loanController";
import { authMiddleware } from "../middleware/auth.middleware";
import { validate } from "../middleware/validate.middleware";
import { loanSchema } from "../schemas/loanSchema";

const router = Router();

router.get("/", loanController.getLoans);
router.post("/", authMiddleware, validate(loanSchema), loanController.createLoan);
router.post("/:id/return", authMiddleware, validate(loanSchema), loanController.returnLoan);

export default router;
