import React, { useState } from "react";
import { ChatBox } from "./components/ChatBox";
import Login from "./pages/Login";
import Register from "./pages/Register";

const App: React.FC = () => {
  const [userId, setUserId] = useState<string | null>(null);

  if (!userId) return <div className="p-6"><h2 className="mb-4">Silahkan Login / Register</h2><Login onLogin={(id)=>setUserId(id)} /><Register /></div>

  return (
    <div style={{height:'100vh', display:'flex', padding:20}}>
      <div style={{flex:1, borderRight:'1px solid #ddd'}}><ChatBox userId={userId} /></div>
      <div style={{width:320, paddingLeft:20}}>
        <h3>Sidebar</h3>
        <p>User ID: {userId}</p>
      </div>
    </div>
  );
};

export default App;
