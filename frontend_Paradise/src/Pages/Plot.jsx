import { useEffect, useState } from "react";
import API from "../api";
import "./Plot.css"; // use new CSS

export default function Plot() {
  const [projects, setProjects] = useState([]);
  const [plots, setPlots] = useState([]);
  const [image, setImage] = useState(null);

  const [form, setForm] = useState({
    projectId: "",
    category: "",
    plotSize: "",
    price: "",
    amenities: "",
    status: ""
  });

  const load = () => {
    API.get("/projects").then(r => setProjects(r.data));
    API.get("/plots").then(r => setPlots(r.data));
  };

  useEffect(() => { load(); }, []);

  const submit = async () => {
    const fd = new FormData();
    Object.keys(form).forEach(k => fd.append(k, form[k]));
    if (image) fd.append("image", image);

    await API.post("/plots/upload", fd);
    load();
  };

  return (
    <div className="plot-page">
      <h2>Add Plot</h2>
      <div className="add-plot-section">
        <select onChange={e => setForm({ ...form, projectId: e.target.value })}>
          <option>Select Project</option>
          {projects.map(p => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>

        <input placeholder="Category"
          onChange={e => setForm({ ...form, category: e.target.value })}
        />
        <input placeholder="Size"
          onChange={e => setForm({ ...form, plotSize: e.target.value })}
        />
        <input placeholder="Price"
          type="number"
          onChange={e => setForm({ ...form, price: e.target.value })}
        />
        <input placeholder="Amenities"
          onChange={e => setForm({ ...form, amenities: e.target.value })}
        />
        <input placeholder="Status"
          onChange={e => setForm({ ...form, status: e.target.value })}
        />
        <input type="file" onChange={e => setImage(e.target.files[0])} />
        <button onClick={submit}>Add Plot</button>
      </div>

      <hr/>

      <h2>Plot List</h2>
      {plots.map(p => (
        <div className="plot-card" key={p.id}>
          <p>Project: {p.project?.name}</p>
          <p>Size: {p.plotSize}</p>
          <p>Price: ₹{p.price}</p>
          <p>Amenities: {p.amenities}</p>
          <p>Status: {p.status}</p>

          {p.image &&
            <img
              src={`http://localhost:3000/uploads/plots/${p.image}`}
              alt={p.plotSize}
            />
          }
        </div>
      ))}
    </div>
  );
}
