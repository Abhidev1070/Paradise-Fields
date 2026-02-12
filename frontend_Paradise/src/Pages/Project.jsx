import { useEffect, useState } from "react";
import API from "../api";

export default function Project() {

  const [projects, setProjects] = useState([]);
  const [image, setImage] = useState(null);

  const [form, setForm] = useState({
    name:"",
    location:"",
    description:""
  });

  const loadProjects = () => {
    API.get("/projects").then(res => setProjects(res.data));
  };

  useEffect(()=>{ loadProjects(); },[]);

  const submit = async () => {
    const fd = new FormData();
    Object.keys(form).forEach(k=>fd.append(k,form[k]));
    if(image) fd.append("image", image);

    await API.post("/projects/upload", fd);
    loadProjects();
  };

  return (
    <div>
      <h2>Add Project</h2>

      <input placeholder="Name"
        onChange={e=>setForm({...form,name:e.target.value})}
      />

      <input placeholder="Location"
        onChange={e=>setForm({...form,location:e.target.value})}
      />

      <input placeholder="Description"
        onChange={e=>setForm({...form,description:e.target.value})}
      />

      <input type="file" onChange={e=>setImage(e.target.files[0])} />

      <button onClick={submit}>Add Project</button>

      <hr/>

      <h2>Project List</h2>
      {projects.map(p=>(
        <div key={p.id}>
          <h3>{p.name}</h3>
          <p>{p.location}</p>
          {p.image &&
            <img
              src={`http://localhost:3000/uploads/projects/${p.image}`}
              width="200"
            />
          }
        </div>
      ))}
    </div>
  );
}
