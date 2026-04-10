import { Request, Response } from "express";
import * as userService from "../services/userService";
import path from "path";
import fs from "fs";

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

export const uploadAvatar = async (req: any, res: any) => {
    if (!req.file) {
        return res.status(400).json({ message: "File not uploaded." });
    }
 
    const existingUser = await userService.getUserById(req.user.id);
    if (existingUser?.avatarUrl) {
        const oldFilePath = path.join(process.cwd(), existingUser.avatarUrl);
        if (fs.existsSync(oldFilePath)) {
            fs.unlinkSync(oldFilePath);
        }
    }
 
    const avatarUrl = `/uploads/avatars/${req.file.filename}`;
    await userService.updateAvatarUrl(req.user.id, avatarUrl);
 
    res.json({
        message: "Avatar updated successfully.",
        avatarUrl
    });
};
 
export const deleteAvatar = async (req: any, res: any) => {
    const user = await userService.getUserById(req.user.id);
    if (!user || !user.avatarUrl) {
        return res.status(404).json({ message: "Avatar not found." });
    }
 
    const filePath = path.join(process.cwd(), user.avatarUrl);
    if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
    }
 
    await userService.updateAvatarUrl(req.user.id, null);
 
    res.json({ message: "Avatar deleted successfully." });
};