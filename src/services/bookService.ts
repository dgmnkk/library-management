import { prisma } from "../db/prisma";
import { Book } from "../types";

export const getAllBooks = (): Promise<Book[]> => prisma.book.findMany();

export const getBookById = (id: string): Promise<Book | null> =>
    prisma.book.findUnique({ where: { id } });

export const createBook = (data: any): Promise<Book> =>
    prisma.book.create({ data });

export const updateBook = (id: string, data: any): Promise<Book> =>
    prisma.book.update({ where: { id }, data });

export const deleteBook = (id: string): Promise<Book> =>
    prisma.book.delete({ where: { id } });