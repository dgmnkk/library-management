import { Router } from "express";
import * as loanController from "../controllers/loanController";

const router = Router();

router.get("/", loanController.getLoans);
router.post("/", loanController.createLoan);
router.post("/:id/return", loanController.returnLoan);

export default router;
