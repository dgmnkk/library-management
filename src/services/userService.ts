import { prisma } from "../db/prisma";

export const getAllUsers = () => {
    return prisma.user.findMany({
        select: {
            id: true,
            name: true,
            email: true,
            role: true
        }
    });
};

export const getUserById = (id: string) => {
    return prisma.user.findUnique({
        where: { id },
        select: {
            id: true,
            name: true,
            email: true,
            role: true
        }
    });
};

export const createUser = (data: {
    name: string;
    email: string;
    passwordHash: string;
}) => {
    return prisma.user.create({
        data
    });
};
