import { z } from "zod";

export const loanSchema = z.object({
    userId: z.string().min(1),
    bookId: z.string().min(1)
});

export const createLoanSchema = z.object({
    bookId: z.string().min(1)
});