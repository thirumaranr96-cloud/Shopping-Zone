import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AddProduct() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    category: "Electronics",
    price: "",
    discountedPrice: "",
    image: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const existing = JSON.parse(sessionStorage.getItem("products")) || [];
    sessionStorage.setItem("products", JSON.stringify([...existing, form]));
    alert("Product Added!");
    navigate("/shop");
  };

  return (
    <div style={{ maxWidth: "450px", margin: "40px auto", padding: "25px", border: "1px solid #ddd", borderRadius: "10px", background: "#fff" }}>
      <h2 style={{ marginBottom: "20px", textAlign: "center" }}>Add New Product</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        <input name="name" placeholder="Product Name" required onChange={handleChange} style={{ padding: "10px" }} />
        
        <select name="category" onChange={handleChange} style={{ padding: "10px" }}>
          <option value="Electronics">Electronics</option>
          <option value="Fashion">Fashion</option>
          <option value="Accessories">Accessories</option>
        </select>

        <input name="price" type="number" placeholder="Original Price (₹)" required onChange={handleChange} style={{ padding: "10px" }} />
        <input name="discountedPrice" type="number" placeholder="Offer Price (₹)" onChange={handleChange} style={{ padding: "10px" }} />
        <input name="image" placeholder="Image URL (https://...)" required onChange={handleChange} style={{ padding: "10px" }} />

        <button type="submit" style={{ padding: "12px", background: "#000", color: "#fff", border: "none", borderRadius: "6px", fontWeight: "bold", cursor: "pointer" }}>
          Save Product
        </button>
      </form>
    </div>
  );
}

export default AddProduct;
