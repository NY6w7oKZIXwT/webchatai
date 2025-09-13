import axios from "axios";
export const sendMessage = (message: string, userId: string, model: string) =>
  axios.post("http://localhost:5000/chat", { message, userId, model }).then(r => r.data.reply);
export const getHistory = (userId: string) =>
  axios.get(`http://localhost:5000/chat/${userId}`).then(r => r.data);
