import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

export default function Register() {

  const navigate = useNavigate();

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [msg,setMsg] = useState("");

  const submit = async (e)=>{
    e.preventDefault();
    
    try {
      await API.post("/auth/register", { name, email, password });
      navigate("/login");
    } catch (err) {
      setMsg(err.response.data.msg);
    }
  };

  return (
    <div style={{ padding:"20px" }}>

      <h2>Register</h2>

      <form onSubmit={submit}>

        <input
          placeholder="Name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
        /><br />

        <input
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        /><br />

        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        /><br />

        <button>Register</button>
      </form>

      <p>{msg}</p>

      <p>
        Already have account? <Link to="/login">Login</Link>
      </p>

    </div>
  );
}
