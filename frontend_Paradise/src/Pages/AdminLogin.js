import { useState } from "react";
import API from "../api";
import "./AdminLogin.css";

function AdminLogin({ setToken }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");
  const [isRegister, setIsRegister] = useState(false);

  const handleAuth = async () => {
    try {
      if (isRegister) {
        await API.post("/auth/register", form);
        setMsg("Registration successful ✅ Please login");
        setIsRegister(false); // switch to login
      } else {
        const res = await API.post("/auth/login", form);
        localStorage.setItem("token", res.data.token);
        setToken(res.data.token);
        setMsg("Login successful ✅");
      }
    } catch (err) {
      setMsg("Error: Invalid credentials or already registered ❌");
    }
  };

  return (
    <div className="container">
      <div className="form-group">
        <h1>{isRegister ? "Admin Register" : "Admin Login"}</h1>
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
        <button onClick={handleAuth}>{isRegister ? "Register" : "Login"}</button>
        <p className={msg.includes("successful") ? "success" : ""}>{msg}</p>
        <p>
          {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
          <span
            className="toggle"
            onClick={() => { setIsRegister(!isRegister); setMsg(""); }}
          >
            {isRegister ? "Login" : "Register"}
          </span>
        </p>
      </div>
    </div>
  );
}

export default AdminLogin;
