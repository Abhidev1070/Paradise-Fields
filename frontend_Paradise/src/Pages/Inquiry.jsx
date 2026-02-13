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

  const load = async () => {
    try {
      const [projectsRes, plotsRes, inquiriesRes] = await Promise.all([
        API.get("/projects"),
        API.get("/plots"),
        API.get("/inquiries")
      ]);
      setProjects(projectsRes.data);
      setPlots(plotsRes.data);
      setInquiries(inquiriesRes.data);
    } catch (err) {
      alert("Failed to load data. Please try again.");
      console.error(err);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async () => {
    // Basic validation
    if (!form.name || !form.phone || !form.email || !form.message) {
      alert("Please fill in all required fields!");
      return;
    }

    try {
      await API.post("/inquiries", form);
      alert("Inquiry submitted successfully! ✅");
      setForm({
        name: "",
        phone: "",
        email: "",
        message: "",
        projectId: "",
        plotId: ""
      });
      load();
    } catch (err) {
      alert("Failed to submit inquiry. Please try again.");
      console.error(err);
    }
  };

  return (
    <div className="inquiry-page">
      <h2>Send Inquiry</h2>
      <div className="form-section">
        <input
          placeholder="Name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Phone"
          value={form.phone}
          onChange={e => setForm({ ...form, phone: e.target.value })}
        />
        <input
          placeholder="Email"
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
        />
        <textarea
          placeholder="Message"
          value={form.message}
          onChange={e => setForm({ ...form, message: e.target.value })}
        />
        <select
          value={form.projectId}
          onChange={e => setForm({ ...form, projectId: e.target.value })}
        >
          <option value="">Select Project</option>
          {projects.map(p => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>
        <select
          value={form.plotId}
          onChange={e => setForm({ ...form, plotId: e.target.value })}
        >
          <option value="">Select Plot</option>
          {plots.map(p => (
            <option key={p.id} value={p.id}>Plot {p.id}</option>
          ))}
        </select>
        <button onClick={submit}>Submit</button>
      </div>

      <hr />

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
