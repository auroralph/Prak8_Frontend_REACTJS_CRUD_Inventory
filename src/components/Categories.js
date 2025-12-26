import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Categories.css";


const API_URL = "http://127.0.0.1:8000/api/categories";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ name: "" });
  const [editingId, setEditingId] = useState(null);

  const fetchCategories = async () => {
    const res = await axios.get(API_URL);
    setCategories(res.data);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await axios.put(`${API_URL}/${editingId}`, form);
      setEditingId(null);
    } else {
      await axios.post(API_URL, form);
    }
    setForm({ name: "" });
    fetchCategories();
  };

  const handleEdit = (cat) => {
    setForm({ name: cat.name });
    setEditingId(cat.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Yakin hapus kategori?")) {
      await axios.delete(`${API_URL}/${id}`);
      fetchCategories();
    }
  };

  return (
    <div className="container">
      <h2>🌸 Product Categories 🌸</h2>
      <h3>Manage your beauty collections effortlessly</h3>

      <div className="card">
        <form className="form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Categories name..."
            value={form.name}
            onChange={handleChange}
            required
          />
          <button className="btn primary">
            {editingId ? "Update" : "Add"}
          </button>
        </form>
      </div>

      <div className="card">
        <ul className="list">
          {categories.map((c) => (
            <li key={c.id} className="list-item">
              <span>{c.name}</span>
              <div>
                <button className="btn edit" onClick={() => handleEdit(c)}>
                  Edit
                </button>
                <button
                  className="btn delete"
                  onClick={() => handleDelete(c.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Categories;
