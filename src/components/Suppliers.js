import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Suppliers.css";

const API_URL = "http://127.0.0.1:8000/api/suppliers";

function Suppliers() {
  const [suppliers, setSuppliers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "" });
  const [editingId, setEditingId] = useState(null);

  const fetchSuppliers = async () => {
    const res = await axios.get(API_URL);
    setSuppliers(res.data);
  };

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await axios.put(`${API_URL}/${editingId}`, form);
      setEditingId(null);
    } else {
      await axios.post(API_URL, form);
    }
    setForm({ name: "", email: "" });
    fetchSuppliers();
  };

  const handleEdit = (s) => {
    setForm({ name: s.name, email: s.email });
    setEditingId(s.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Hapus supplier ini?")) {
      await axios.delete(`${API_URL}/${id}`);
      fetchSuppliers();
    }
  };

  return (
    <div className="container">
      <h2>🤝 Partner Management 🤝</h2>
      <h3>Manage your beauty partners effortlessly</h3>

      <div className="card">
        <form className="form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Partner Name..."
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Partner Email..."
            value={form.email}
            onChange={handleChange}
            required
          />
          <button className="btn primary">
            {editingId ? "Update" : "Add"}
          </button>
        </form>
      </div>

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Partner Name</th>
              <th>Email</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {suppliers.map((s) => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{s.email}</td>
                <td>
                  <button className="btn edit" onClick={() => handleEdit(s)}>
                    Edit
                  </button>
                  <button
                    className="btn delete"
                    onClick={() => handleDelete(s.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Suppliers;
