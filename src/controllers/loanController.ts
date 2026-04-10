import { Request, Response } from "express";
import * as loanService from "../services/loanService";
import { loanSchema } from "../schemas/loanSchema";

export const getLoans = async (req: Request, res: Response) => {
    const loans = await loanService.getAllLoans();
    res.json(loans);
};

export const createLoan = async (req: any, res: any) => {
    const userId = req.user.id;
    const { bookId } = req.body;
    const loan = await loanService.createLoan(userId, bookId);
    res.status(201).json(loan);
};

export const returnLoan = async (req: Request, res: Response) => {
    try {
        const loan = await loanService.returnLoan(req.params.id as string);
        res.json(loan);
    } catch (err: any) {
        res.status(400).json({ message: err.message });
    }
};
