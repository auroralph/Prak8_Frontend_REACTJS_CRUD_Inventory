import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Products.css";

const API_URL = "http://127.0.0.1:8000/api/products";

function Products() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", price: "" });
  const [editingId, setEditingId] = useState(null);

  const fetchProducts = async () => {
    const res = await axios.get(API_URL);
    setProducts(res.data);
  };

  useEffect(() => {
    fetchProducts();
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
    setForm({ name: "", price: "" });
    fetchProducts();
  };

  const handleEdit = (p) => {
    setForm({ name: p.name, price: p.price });
    setEditingId(p.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Hapus produk ini?")) {
      await axios.delete(`${API_URL}/${id}`);
      fetchProducts();
    }
  };

  return (
    <div className="container">
      <h2>💄 Catalog 💄</h2>
      <h3>Curated beauty items for your store</h3>

      <div className="card">
        <form className="form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Item name..."
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="price"
            placeholder="Price..."
            value={form.price}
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
              <th>Item Name</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>Rp {Number(p.price).toLocaleString("id-ID")}</td>
                <td>
                  <button className="btn edit" onClick={() => handleEdit(p)}>
                    Edit
                  </button>
                  <button
                    className="btn delete"
                    onClick={() => handleDelete(p.id)}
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

export default Products;
