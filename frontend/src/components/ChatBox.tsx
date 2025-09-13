import React, { useState, useEffect } from "react";
import { sendMessage, getHistory } from "../services/aiService";

interface Props { userId: string; }
export const ChatBox: React.FC<Props> = ({ userId }) => {
  const [messages, setMessages] = useState<{role:string,content:string}[]>([]);
  const [input, setInput] = useState("");
  const [model, setModel] = useState("GPT-Sim");

  useEffect(() => { getHistory(userId).then(h => setMessages(h.flatMap((c:any) => c.messages))); }, [userId]);

  const handleSend = async () => {
    if (!input) return;
    setMessages(prev => [...prev, {role:"user",content:input}]);
    const reply = await sendMessage(input, userId, model);
    setMessages(prev => [...prev, {role:"ai",content:reply}]);
    setInput("");
  };

  return (
    <div style={{display:'flex', flexDirection:'column', height:'100%'}}>
      <div style={{padding:8}}>
        <select value={model} onChange={e=>setModel(e.target.value)}>
          <option value="GPT-Sim">GPT-Sim</option>
          <option value="Gemini-Sim">Gemini-Sim</option>
        </select>
      </div>
      <div style={{flex:1, overflow:'auto', padding:8}}>
        {messages.map((m,i)=><div key={i} style={{textAlign: m.role==='ai' ? 'left' : 'right', margin:6}}>
          <span style={{display:'inline-block', padding:'8px 12px', borderRadius:8, background:'#333', color:'#fff'}}>{m.content}</span>
        </div>)}
      </div>
      <div style={{display:'flex', padding:8}}>
        <input value={input} onChange={e=>setInput(e.target.value)} style={{flex:1, padding:8}} />
        <button onClick={handleSend} style={{marginLeft:8}}>Send</button>
      </div>
    </div>
  );
};
