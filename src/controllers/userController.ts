import { Request, Response } from "express";
import * as userService from "../services/userService";
import { userSchema } from "../schemas/userSchema";

export const getUsers = (req: Request, res: Response) => {
    res.json(userService.getAllUsers());
};

export const getUser = (req: Request, res: Response) => {
    const user = userService.getUserById(req.params.id as string);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
};

export const createUser = (req: Request, res: Response) => {
    try {
        const data = userSchema.parse(req.body);
        const user = userService.createUser(data);
        res.status(201).json(user);
    } catch (err: any) {
        res.status(400).json({ message: err.errors || err.message });
    }
};
