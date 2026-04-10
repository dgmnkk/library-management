import { prisma } from "../db/prisma";
import { User } from "../types";

export const getAllUsers = () => {
    return prisma.user.findMany({
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            avatarUrl: true
        }
    });
};

export const getUserById = (id: string): Promise<User | null> => {
    return prisma.user.findUnique({
        where: { id },
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            avatarUrl: true
        }
    });
};

export const createUser = (data: {
    name: string;
    email: string;
    passwordHash: string;
}): Promise<User> => {
    return prisma.user.create({
        data
    });
};

export const updateAvatarUrl = (id: string, avatarUrl: string | null): Promise<User> => {
    return prisma.user.update({
        where: { id },
        data: { avatarUrl }
    });
};