import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { readUsers, saveUser } from "../utils/jsonDB";

const router = Router();

// Register
router.post("/register", async (req, res) => {
  const { username, email, password } = req.body;
  const users = readUsers();
  if (users.find((u:any) => u.email === email)) return res.status(400).json({ msg: "Email sudah terdaftar" });
  const hash = await bcrypt.hash(password, 10);
  saveUser({ id: Date.now().toString(), username, email, password: hash, role: "user" });
  res.json({ success: true });
});

// Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const users = readUsers();
  const user = users.find((u:any) => u.email === email);
  if (!user) return res.status(400).json({ msg: "User tidak ditemukan" });
  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(400).json({ msg: "Password salah" });
  const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET || "secret", { expiresIn: "7d" });
  res.json({ token, username: user.username, role: user.role });
});

export default router;
