import { useEffect, useState } from "react";
import API from "./api";
import "./App.css";

function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("token")
  );

  const [isRegister, setIsRegister] = useState(false);

  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({
    name: "",
    location: "",
    description: ""
  });

  const [authForm, setAuthForm] = useState({
    email: "",
    password: ""
  });

  const [msg, setMsg] = useState("");

  // ================= LOGIN =================
  const login = async () => {
    try {
      const res = await API.post("/auth/login", authForm);
      localStorage.setItem("token", res.data.token);
      setIsLoggedIn(true);
      setMsg("");
    } catch {
      setMsg("Invalid credentials ❌");
    }
  };

  // ================= REGISTER =================
  const register = async () => {
    try {
      await API.post("/auth/register", authForm);
      setMsg("Registration successful ✅ Now login");
      setIsRegister(false);
    } catch {
      setMsg("Registration failed ❌");
    }
  };

  // ================= LOGOUT =================
  const logout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
  };

  // ================= PROJECTS =================
  const loadProjects = () => {
    API.get("/projects").then(res => setProjects(res.data));
  };

  useEffect(() => {
    if (isLoggedIn) loadProjects();
  }, [isLoggedIn]);

  const submit = () => {
    API.post("/projects", form).then(() => {
      loadProjects();
      setForm({ name:"", location:"", description:"" });
    });
  };

  // ================= AUTH UI =================
  if (!isLoggedIn) {
    return (
      <div className="container">

        <h1>{isRegister ? "Admin Register" : "Admin Login"}</h1>

        <div className="form-group">

          <input
            placeholder="Email"
            value={authForm.email}
            onChange={e=>setAuthForm({...authForm,email:e.target.value})}
          />

          <input
            type="password"
            placeholder="Password"
            value={authForm.password}
            onChange={e=>setAuthForm({...authForm,password:e.target.value})}
          />

          {isRegister ? (
            <button onClick={register}>Register</button>
          ) : (
            <button onClick={login}>Login</button>
          )}

          <p>{msg}</p>

          <button
            style={{background:"#64748b"}}
            onClick={()=>setIsRegister(!isRegister)}
          >
            {isRegister ? "Go to Login" : "Create Account"}
          </button>

        </div>
      </div>
    );
  }

  // ================= DASHBOARD =================
  return (
    <div className="container">

      <h1>Paradise Fields Admin</h1>

      <button onClick={logout}>Logout</button>

      <h2>Add Project</h2>

      <div className="form-group">
        <input
          placeholder="Project Name"
          value={form.name}
          onChange={e=>setForm({...form,name:e.target.value})}
        />

        <input
          placeholder="Location"
          value={form.location}
          onChange={e=>setForm({...form,location:e.target.value})}
        />

        <input
          placeholder="Description"
          value={form.description}
          onChange={e=>setForm({...form,description:e.target.value})}
        />

        <button onClick={submit}>Add Project</button>
      </div>

      <hr/>

      <h2>Project List</h2>

      <div className="project-list">
        {projects.map(p => (
          <div className="project-card" key={p.id}>
            <h3>{p.name}</h3>
            <p><strong>Location:</strong> {p.location}</p>
            <p>{p.description}</p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default App;
