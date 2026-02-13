import { useEffect, useState } from "react";
import API from "../api";
import "./Inquiry.css"; // add CSS

export default function Inquiry() {
  const [projects, setProjects] = useState([]);
  const [plots, setPlots] = useState([]);
  const [inquiries, setInquiries] = useState([]);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
    projectId: "",
    plotId: ""
  });

  const load = () => {
    API.get("/projects").then(r => setProjects(r.data));
    API.get("/plots").then(r => setPlots(r.data));
    API.get("/inquiries").then(r => setInquiries(r.data));
  };

  useEffect(() => { load(); }, []);

  const submit = async () => {
    await API.post("/inquiries", form);
    alert("Inquiry submitted");
    load();
  };

  return (
    <div className="inquiry-page">
      <h2>Send Inquiry</h2>
      <div className="form-section">
        <input placeholder="Name"
          onChange={e => setForm({ ...form, name: e.target.value })}
        />
        <input placeholder="Phone"
          onChange={e => setForm({ ...form, phone: e.target.value })}
        />
        <input placeholder="Email"
          onChange={e => setForm({ ...form, email: e.target.value })}
        />
        <textarea placeholder="Message"
          onChange={e => setForm({ ...form, message: e.target.value })}
        />
        <select onChange={e => setForm({ ...form, projectId: e.target.value })}>
          <option>Select Project</option>
          {projects.map(p => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>
        <select onChange={e => setForm({ ...form, plotId: e.target.value })}>
          <option>Select Plot</option>
          {plots.map(p => (
            <option key={p.id} value={p.id}>Plot {p.id}</option>
          ))}
        </select>
        <button onClick={submit}>Submit</button>
      </div>

      <hr/>

      <h2>All Inquiries</h2>
      {inquiries.map(i => (
        <div className="inquiry-card" key={i.id}>
          <p><strong>Name:</strong> {i.name}</p>
          <p><strong>Phone:</strong> {i.phone}</p>
          <p><strong>Email:</strong> {i.email}</p>
          <p><strong>Project:</strong> {i.project?.name || "N/A"}</p>
          <p><strong>Plot ID:</strong> {i.plotId || "N/A"}</p>
          <p><strong>Message:</strong> {i.message}</p>
        </div>
      ))}
    </div>
  );
}
