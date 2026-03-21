import { Request, Response } from "express";
import * as userService from "../services/userService";

export const getUsers =  async (req: Request, res: Response) => {
    const users = await userService.getAllUsers();
    res.json(users);
};

export const getUser = async (req: Request, res: Response) => {
    const user = await userService.getUserById(req.params.id as string);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
};

export const getMe = async (req: any, res: any) => {
    const user = await userService.getUserById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
};