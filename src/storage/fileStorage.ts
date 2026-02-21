import fs from "fs/promises";
import path from "path";

export const dataDir = path.join(__dirname, "../../data");

export const ensureDataDir = async () => {
    try {
        await fs.mkdir(dataDir);
    } catch (err) {}
};

export const saveToFile = async (filename: string, data: any) => {
    await fs.writeFile(path.join(dataDir, filename), JSON.stringify(data, null, 2), "utf-8");
};

export const loadFromFile = async (filename: string) => {
    try {
        const content = await fs.readFile(path.join(dataDir, filename), "utf-8");
        return JSON.parse(content);
    } catch (err) {
        return null;
    }
};
