import { Router } from "express";
import * as loanController from "../controllers/loanController";
import { authMiddleware } from "../middleware/auth.middleware";
import { validate } from "../middleware/validate.middleware";
import { loanSchema } from "../schemas/loanSchema";
import { createLoanSchema } from "../schemas/loanSchema";

const router = Router();

router.get("/", authMiddleware, loanController.getLoans);
router.post("/", authMiddleware, validate(createLoanSchema), loanController.createLoan);
router.post("/:id/return", authMiddleware, loanController.returnLoan);
export default router;
