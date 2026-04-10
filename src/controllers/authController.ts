import { prisma } from "../db/prisma";
import bcrypt from "bcrypt";
import crypto from "crypto";
import { generateToken } from "../utils/jwt";
import { sendMail } from "../utils/sendMail";

export const register = async (req: any, res: any) => {
    const { email, password, name } = req.body;

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) return res.status(400).json({ message: "Email exists" });

    const hash = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
        data: {
            email,
            name,
            passwordHash: hash,
            role: "USER"
        }
    });

    res.status(201).json(user);
};

export const login = async (req: any, res: any) => {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) return res.status(400).json({ message: "Invalid credentials" });

    const token = generateToken({
        id: user.id,
        email: user.email,
        role: user.role
    });

    res.json({
        token,
        user: {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
            avatarUrl: user.avatarUrl
        }
    });
};

export const requestPasswordReset = async (req: any, res: any) => {
    const { email } = req.body;
 
    const successResponse = {
        message: "If the specified email is registered, an email with instructions has been sent."
    };
 
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.json(successResponse);
 
    const rawToken = crypto.randomBytes(32).toString("hex");
    const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");
    const expires = new Date(Date.now() + 15 * 60 * 1000); 
 
    await prisma.user.update({
        where: { email },
        data: {
            resetToken: tokenHash,
            resetTokenExpires: expires
        }
    });
 
    const resetLink = `${process.env.APP_URL ?? "http://localhost:3000"}/auth/reset-password?token=${rawToken}`;
 
    try {
        await sendMail({
            to: email,
            subject: "Password Reset — Library Management System",
            html: `
                <p>Hello, ${user.name}!</p>
                <p>We have received a request to reset your password.</p>
                <p>
                  Click the link below to set a new password (valid for 15 minutes):
                </p>
                <p><a href="${resetLink}">${resetLink}</a></p>
                <p>If you did not request this, please ignore this email.</p>
            `
        });
    } catch (err) {
        console.error("Email send error:", err);
    }
 
    res.json(successResponse);
};
 
export const resetPassword = async (req: any, res: any) => {
    const { token, password } = req.body;
 
    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
 
    const user = await prisma.user.findFirst({
        where: {
            resetToken: tokenHash,
            resetTokenExpires: { gt: new Date() }
        }
    });
 
    if (!user) {
        return res.status(400).json({ message: "Invalid or expired token." });
    }
 
    const passwordHash = await bcrypt.hash(password, 10);
 
    await prisma.user.update({
        where: { id: user.id },
        data: {
            passwordHash,
            resetToken: null,
            resetTokenExpires: null
        }
    });
 
    res.json({ message: "Password changed successfully." });
};