import { Request, Response } from "express";
import * as bookService from "../services/bookService";
import { bookSchema } from "../schemas/bookSchema";
import { Book } from "../types";

export const getBooks = (req: Request, res: Response) => {
    res.json(bookService.getAllBooks());
};

export const getBook = (req: Request, res: Response) => {
    const book = bookService.getBookById(req.params.id as string);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
};

export const createBook = (req: Request, res: Response) => {
    try {
        const data = bookSchema.parse(req.body);
        const book = bookService.createBook(data);
        res.status(201).json(book);
    } catch (err: any) {
        res.status(400).json({ message: err.errors || err.message });
    }
};

export const updateBook = (req: Request, res: Response) => {
    try {
        const data = bookSchema.partial().parse(req.body) as Partial<Book>;
        const book = bookService.updateBook(req.params.id as string, data);
        if (!book) return res.status(404).json({ message: "Book not found" });
        res.json(book);
    } catch (err: any) {
        res.status(400).json({ message: err.errors || err.message });
    }
};

export const deleteBook = (req: Request, res: Response) => {
    const success = bookService.deleteBook(req.params.id as string);
    if (!success) return res.status(404).json({ message: "Book not found" });
    res.status(204).send();
};
