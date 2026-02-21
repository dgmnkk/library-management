import { Request, Response } from "express";
import * as loanService from "../services/loanService";
import { loanSchema } from "../schemas/loanSchema";

export const getLoans = (req: Request, res: Response) => {
    res.json(loanService.getAllLoans());
};

export const createLoan = (req: Request, res: Response) => {
    try {
        const data = loanSchema.parse(req.body);
        const loan = loanService.createLoan(data.userId, data.bookId);
        res.status(201).json(loan);
    } catch (err: any) {
        res.status(400).json({ message: err.message });
    }
};

export const returnLoan = (req: Request, res: Response) => {
    try {
        const loan = loanService.returnLoan(req.params.id as string);
        res.json(loan);
    } catch (err: any) {
        res.status(400).json({ message: err.message });
    }
};
