import { z } from "zod";

export const bookSchema = z.object({
    title: z.string().min(1),
    author: z.string().min(1),
    year: z.number().int().positive(),
    isbn: z.string().min(5),
    available: z.boolean().optional().default(true)
});
