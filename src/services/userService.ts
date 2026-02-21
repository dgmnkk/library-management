import { persistUsers, users } from "../storage/userStorage";
import { User } from "../types";
import { v4 as uuidv4 } from "uuid";

export const getAllUsers = () => Array.from(users.values());

export const getUserById = (id: string) => users.get(id);

export const createUser = (data: Omit<User, "id">) => {
    const id = uuidv4();
    const newUser: User = { id, ...data };
    users.set(id, newUser);
    persistUsers();
    return newUser;
};
