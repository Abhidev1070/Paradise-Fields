import { useState } from "react";
import API from "./api";
import "./App.css";

function AdminLogin() {

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [msg, setMsg] = useState("");

  const login = async () => {
    try {
      const res = await API.post("/auth/login", form);

      localStorage.setItem("token", res.data.token);

      setMsg("Login successful ✅");
    } catch (err) {
      setMsg("Invalid credentials ❌");
    }
  };

  return (
    <div className="container">

      <h1>Admin Login</h1>

      <div className="form-group">

        <input
          placeholder="Email"
          value={form.email}
          onChange={e=>setForm({...form,email:e.target.value})}
        />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={e=>setForm({...form,password:e.target.value})}
        />

        <button onClick={login}>Login</button>

        <p>{msg}</p>

      </div>
    </div>
  );
}

export default AdminLogin;
