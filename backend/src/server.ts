import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth";
import chatRoutes from "./routes/chat";
import adminRoutes from "./routes/admin";
import path from "path";
import fs from "fs";
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const dbDir = path.join(__dirname, "../db");
if (!fs.existsSync(dbDir)) fs.mkdirSync(dbDir);

app.use("/auth", authRoutes);
app.use("/chat", chatRoutes);
app.use("/admin", adminRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
