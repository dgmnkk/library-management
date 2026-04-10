import express from "express";
import bookRoutes from "./routes/bookRoutes";
import userRoutes from "./routes/userRoutes";
import loanRoutes from "./routes/loanRoutes";
import authRoutes from "./routes/authRoutes";
import path from "path/win32";

const app = express();
app.use(express.json());

app.use("/books", bookRoutes);
app.use("/auth", authRoutes);
app.use("/users", userRoutes);
app.use("/loans", loanRoutes);
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

export default app;
