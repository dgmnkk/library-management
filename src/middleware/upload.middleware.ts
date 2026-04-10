import multer from "multer";
import path from "path";
import fs from "fs";
import { v4 as uuidv4 } from "uuid";
import { Request, Response, NextFunction } from "express";
import sharp from "sharp";

const UPLOAD_DIR = path.join(process.cwd(), "uploads/avatars");

if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

const storage = multer.memoryStorage();

const fileFilter = (_req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
    const allowedTypes = ["image/jpeg", "image/png"];
    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error("Invalid file type. Only JPEG and PNG are allowed."));
    }
};

export const uploadMiddleware = multer({
    storage,
    fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 } 
});
 

export const handleAvatarUpload = (req: any, res: any, next: any) => {
    uploadMiddleware.single("avatar")(req, res, (err) => {
        if (err instanceof multer.MulterError) {
            if (err.code === "LIMIT_FILE_SIZE") {
                return res.status(400).json({ message: "File too large. Maximum size is 5 MB." });
            }
            return res.status(400).json({ message: err.message });
        }
        if (err) {
            return res.status(400).json({ message: err.message });
        }
        next();
    });
};


export const processAvatar = async (req: any, res: Response, next: NextFunction) => {
    if (!req.file) return next();

    try {
        const filename = `${uuidv4()}.webp`;
        const outputPath = path.join(UPLOAD_DIR, filename);

        await sharp(req.file.buffer)
            .resize(256, 256, {
                fit: "cover",      
                position: "center"
            })
            .webp({ quality: 85 }) 
            .toFile(outputPath);

        req.file.filename = filename;
        req.file.path = outputPath;

        next();
    } catch (err) {
        next(new Error("Image processing failed: "));
    }
};