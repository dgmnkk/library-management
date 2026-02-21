import { Book } from "../types";
import { saveToFile, loadFromFile, ensureDataDir } from "./fileStorage";

const file = "books.json";
export const books: Map<string, Book> = new Map();

(async () => {
    await ensureDataDir();
    const data: Book[] = (await loadFromFile(file)) || [];
    data.forEach(b => books.set(b.id, b));
})();

export const persistBooks = () => saveToFile(file, Array.from(books.values()));
