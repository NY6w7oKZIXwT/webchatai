import fs from "fs";
import path from "path";
const DB_DIR = path.join(__dirname, "../db");
const CHAT_LIMIT = 1000;
if (!fs.existsSync(DB_DIR)) fs.mkdirSync(DB_DIR);

function getLatestChatFile() {
  const files = fs.readdirSync(DB_DIR).filter(f => f.startsWith("chats_")).sort();
  if (files.length === 0) return "chats_1.json";
  return files[files.length - 1];
}

function readJson(file: string) {
  const filePath = path.join(DB_DIR, file);
  if (!fs.existsSync(filePath)) fs.writeFileSync(filePath, "[]");
  return JSON.parse(fs.readFileSync(filePath, "utf-8"));
}

function writeJson(file: string, data: any) {
  fs.writeFileSync(path.join(DB_DIR, file), JSON.stringify(data, null, 2));
}

// Chat functions
export function saveChat(chat: any) {
  let file = getLatestChatFile();
  let chats = readJson(file);
  if (chats.length >= CHAT_LIMIT) {
    const nextIndex = parseInt(file.match(/\d+/)?.[0] || "1") + 1;
    file = `chats_${nextIndex}.json`;
    chats = [];
  }
  chats.push(chat);
  writeJson(file, chats);
}

export function getChatsByUser(userId: string) {
  const files = fs.readdirSync(DB_DIR).filter(f => f.startsWith("chats_"));
  let all: any[] = [];
  files.forEach(f => {
    const data = readJson(f);
    all = all.concat(data.filter((c: any) => c.userId === userId));
  });
  return all;
}

// User functions
const USERS_FILE = path.join(DB_DIR, "users.json");
if (!fs.existsSync(USERS_FILE)) fs.writeFileSync(USERS_FILE, "[]");
export function readUsers() { return JSON.parse(fs.readFileSync(USERS_FILE, "utf-8")); }
export function saveUser(user: any) {
  const users = readUsers();
  users.push(user);
  writeJson("users.json", users);
}

// API key functions
const API_KEYS_FILE = path.join(DB_DIR, "apiKeys.json");
if (!fs.existsSync(API_KEYS_FILE)) fs.writeFileSync(API_KEYS_FILE, "[]");
export function readApiKeys() { return JSON.parse(fs.readFileSync(API_KEYS_FILE, "utf-8")); }
export function saveApiKey(apiKey: any) {
  const keys = readApiKeys();
  keys.push(apiKey);
  writeJson("apiKeys.json", keys);
}
