import React, { useState } from "react";
import axios from "axios";

const Login: React.FC<{onLogin:(id:string)=>void}> = ({onLogin}) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = async () => {
    try {
      const res = await axios.post("http://localhost:5000/auth/login", { email, password });
      const token = res.data.token;
      const userId = res.data.username || "user-"+Date.now();
      onLogin(userId);
    } catch (err:any) {
      alert(err.response?.data?.msg || "Login gagal");
    }
  };

  return (<div style={{marginBottom:20}}>
    <h3>Login</h3>
    <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} /><br/>
    <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} /><br/>
    <button onClick={submit}>Login</button>
  </div>);
};

export default Login;
