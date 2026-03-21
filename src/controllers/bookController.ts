import { Request, Response } from "express";
import * as bookService from "../services/bookService";

export const getBooks = async (req: Request, res: Response) => {
    const books = await bookService.getAllBooks(); 
    res.json(books);
};

export const getBook = async (req: Request, res: Response) => {
    const book = await bookService.getBookById(req.params.id as string);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
};

export const createBook = async (req: Request, res: Response) => {
    const book = await bookService.createBook(req.body);
    res.status(201).json(book);
};

export const updateBook = async (req: Request, res: Response) => {
    const id = req.params.id as string; 
    const book = await bookService.updateBook(id, req.body);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
};

export const deleteBook = async (req: Request, res: Response) => {
    const success = await bookService.deleteBook(req.params.id as string);
    if (!success) return res.status(404).json({ message: "Book not found" });
    res.status(204).send();
};
