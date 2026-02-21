import { Loan } from "../types";
import { saveToFile, loadFromFile, ensureDataDir } from "./fileStorage";

const file = "loans.json";
export const loans: Map<string, Loan> = new Map();

(async () => {
    await ensureDataDir();
    const data: Loan[] = (await loadFromFile(file)) || [];
    data.forEach(l => loans.set(l.id, l));
})();

export const persistLoans = () => saveToFile(file, Array.from(loans.values()));
