import React, { useState } from "react";
import axios from "axios";

const Register: React.FC = () => {
  const [username,setUsername]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");

  const submit = async () => {
    try {
      await axios.post("http://localhost:5000/auth/register", { username, email, password });
      alert("Register sukses, silakan login");
    } catch (err:any) {
      alert(err.response?.data?.msg || "Register gagal");
    }
  };

  return (<div>
    <h3>Register</h3>
    <input placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} /><br/>
    <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} /><br/>
    <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} /><br/>
    <button onClick={submit}>Register</button>
  </div>);
};

export default Register;
