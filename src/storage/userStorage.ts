import { User } from "../types";
import { saveToFile, loadFromFile, ensureDataDir } from "./fileStorage";

const file = "users.json";
export const users: Map<string, User> = new Map();

(async () => {
    await ensureDataDir();
    const data: User[] = (await loadFromFile(file)) || [];
    data.forEach(u => users.set(u.id, u));
})();

export const persistUsers = () => saveToFile(file, Array.from(users.values()));
