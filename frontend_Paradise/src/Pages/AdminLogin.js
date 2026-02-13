import { useState } from "react";
import API from "../api";
import "./AdminLogin.css"; // updated to new CSS

function AdminLogin({ setToken }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");

  const login = async () => {
    try {
      const res = await API.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      setToken(res.data.token);
      setMsg("Login successful ✅");
    } catch (err) {
      setMsg("Invalid credentials ❌");
    }
  };

  return (
    <div className="container">
      <div className="form-group">
        <h1>Admin Login</h1>
        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <button onClick={login}>Login</button>
        <p className={msg.includes("successful") ? "success" : ""}>{msg}</p>
      </div>
    </div>
  );
}

export default AdminLogin;
