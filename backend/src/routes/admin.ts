import { Router } from "express";
import { readApiKeys, saveApiKey } from "../utils/jsonDB";
const router = Router();

router.post("/apikey", (req, res) => {
  const { provider, key } = req.body;
  saveApiKey({ provider, key, active: true });
  res.json({ success: true });
});

router.get("/apikey", (req, res) => {
  res.json(readApiKeys());
});

export default router;
