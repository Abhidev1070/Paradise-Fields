import { useEffect, useState } from "react";
import API from "../api";
import "./Project.css"; // new CSS

export default function Project() {
  const [projects, setProjects] = useState([]);
  const [image, setImage] = useState(null);

  const [form, setForm] = useState({
    name: "",
    location: "",
    description: "",
    price: "",
    category: "",
    available: "",
  });

  const [filters, setFilters] = useState({
    location: "",
    priceMin: "",
    priceMax: "",
    category: "",
    available: "",
  });

  const loadProjects = async (filterParams = {}) => {
    try {
      const res = await API.get("/projects", { params: filterParams });
      setProjects(res.data);
      if (filterParams && res.data.length === 0) {
        alert("No projects match your filter criteria!");
      }
    } catch (err) {
      alert("Failed to load projects. Please try again.");
      console.error(err);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const submit = async () => {
    // Validation
    if (!form.name || !form.location || !form.description || !form.price || !form.category || !form.available) {
      alert("Please fill in all required fields!");
      return;
    }

    try {
      const fd = new FormData();
      Object.keys(form).forEach((k) => fd.append(k, form[k]));
      if (image) fd.append("image", image);

      await API.post("/projects/upload", fd);
      alert("Project added successfully! ✅");

      // Reset form
      setForm({
        name: "",
        location: "",
        description: "",
        price: "",
        category: "",
        available: "",
      });
      setImage(null);

      loadProjects(); // refresh project list
    } catch (err) {
      alert("Failed to add project. Please try again.");
      console.error(err);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
  };

  const handleSearch = () => {
    const params = { ...filters };
    if (!params.available) delete params.available;
    if (!params.priceMin) delete params.priceMin;
    if (!params.priceMax) delete params.priceMax;

    loadProjects(params);
  };

  return (
    <div className="project-page">
      {/* Add Project Section */}
      <h2>Add Project</h2>
      <div className="add-project-section">
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Location"
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
        />
        <input
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <input
          placeholder="Price"
          type="number"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
        <input
          placeholder="Category"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />
        <select
          value={form.available}
          onChange={(e) => setForm({ ...form, available: e.target.value })}
        >
          <option value="">Select Availability</option>
          <option value="true">Available</option>
          <option value="false">Not Available</option>
        </select>
        <input type="file" onChange={(e) => setImage(e.target.files[0])} />
        <button onClick={submit}>Add Project</button>
      </div>

      <hr />

      {/* Filter Section */}
      <h2>Filter Projects</h2>
      <div className="filter-section">
        <input
          placeholder="Location"
          name="location"
          value={filters.location}
          onChange={handleFilterChange}
        />
        <input
          placeholder="Min Price"
          type="number"
          name="priceMin"
          value={filters.priceMin}
          onChange={handleFilterChange}
        />
        <input
          placeholder="Max Price"
          type="number"
          name="priceMax"
          value={filters.priceMax}
          onChange={handleFilterChange}
        />
        <input
          placeholder="Category"
          name="category"
          value={filters.category}
          onChange={handleFilterChange}
        />
        <select
          name="available"
          value={filters.available}
          onChange={handleFilterChange}
        >
          <option value="">Select Availability</option>
          <option value="true">Available</option>
          <option value="false">Not Available</option>
        </select>
        <button onClick={handleSearch}>Search</button>
      </div>

      {/* Project List */}
      <h2>Project List</h2>
      {projects.map((p) => (
        <div className="project-card" key={p.id}>
          <h3>{p.name}</h3>
          <p>{p.location}</p>
          <p>
            {p.category} | ${p.price} |{" "}
            {p.available ? "Available" : "Not Available"}
          </p>
          {p.image && (
            <img
              src={`http://localhost:3000/uploads/projects/${p.image}`}
              alt={p.name}
            />
          )}
        </div>
      ))}
    </div>
  );
}
