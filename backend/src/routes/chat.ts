import { Router } from "express";
import { saveChat, getChatsByUser, readApiKeys } from "../utils/jsonDB";

const router = Router();

// Chat AI
router.post("/", (req, res) => {
  const { message, userId, model } = req.body;
  const apiKeys = readApiKeys();
  const apiKey = apiKeys.find((k: any) => k.active && k.provider === model)?.key || "dummy-key";

  // Simulasi AI
  const reply = `[${model}] AI: ${message.split("").reverse().join("")}`;

  const chat = {
    userId, model,
    messages: [
      { role: "user", content: message, timestamp: new Date() },
      { role: "ai", content: reply, timestamp: new Date() }
    ]
  };
  saveChat(chat);
  res.json({ reply });
});

// Riwayat chat per user
router.get("/:userId", (req, res) => {
  const chats = getChatsByUser(req.params.userId);
  res.json(chats);
});

export default router;
