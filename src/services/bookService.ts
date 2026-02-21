import { books, persistBooks } from "../storage/bookStorage";
import { Book } from "../types";
import { v4 as uuidv4 } from "uuid";

export const getAllBooks = () => Array.from(books.values());

export const getBookById = (id: string) => books.get(id);

export const createBook = (data: Omit<Book, "id">) => {
    const id = uuidv4();
    const newBook: Book = { id, ...data };
    books.set(id, newBook);
    persistBooks();
    return newBook;
};

export const updateBook = (id: string, data: Partial<Book>) => {
    const book = books.get(id);
    if (!book) return null;
    const updatedBook = { ...book, ...data };
    books.set(id, updatedBook);
    persistBooks();
    return updatedBook;
};

export const deleteBook = (id: string) => {
    const deleted = books.delete(id);
    persistBooks();
    return deleted;
};