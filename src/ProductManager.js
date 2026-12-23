import React, { useState, useEffect } from 'react';
import './ProductManager.css';

function ProductManager() {
  // 1. Saved products-a localStorage-la irundhu load pannum
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("shop_products");
    return saved ? JSON.parse(saved) : [];
  });

  const [form, setForm] = useState({
    name: "",
    category: "Electronics",
    price: "",
    image: ""
  });

  // Edit mode-la irukkom-aa nu track panna index state
  const [editIndex, setEditIndex] = useState(null);

  // 2. Products maarum podhellam localStorage-la save pannum
  useEffect(() => {
    localStorage.setItem("shop_products", JSON.stringify(products));
  }, [products]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 3. Add OR Update Submit Handler
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editIndex !== null) {
      // Update existing product
      const updatedList = [...products];
      updatedList[editIndex] = form;
      setProducts(updatedList);
      setEditIndex(null);
      alert("Product Updated!");
    } else {
      // Add new product
      setProducts([...products, form]);
      alert("Product Added!");
    }

    // Form reset
    setForm({ name: "", category: "Electronics", price: "", image: "" });
  };

  // 4. Edit button click panna form-la data fill aagum
  const handleEdit = (index) => {
    setForm(products[index]);
    setEditIndex(index);
  };

  // 5. Delete button click panna list-la irundhu remove aagum
  const handleDelete = (index) => {
    if (window.confirm("Indha product-a delete pannalama machi?")) {
      const filtered = products.filter((_, i) => i !== index);
      setProducts(filtered);
      if (editIndex === index) {
        setEditIndex(null);
        setForm({ name: "", category: "Electronics", price: "", image: "" });
      }
    }
  };

  return (
    <div className="pm-container">
      {/* Left Side: Add / Update Form */}
      <div className="pm-form-box">
        <h2>{editIndex !== null ? "Update Product" : "Add New Product"}</h2>

        <form onSubmit={handleSubmit} className="pm-form">
          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <select name="category" value={form.category} onChange={handleChange}>
            <option value="Electronics">Electronics</option>
            <option value="Fashion">Fashion</option>
            <option value="Accessories">Accessories</option>
          </select>

          <input
            type="number"
            name="price"
            placeholder="Price (₹)"
            value={form.price}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="image"
            placeholder="Image URL (e.g., /images/shoe.jpg)"
            value={form.image}
            onChange={handleChange}
            required
          />

          <button type="submit" className="pm-submit-btn">
            {editIndex !== null ? "Update Product" : "Add Product"}
          </button>

          {editIndex !== null && (
            <button
              type="button"
              className="pm-cancel-btn"
              onClick={() => {
                setEditIndex(null);
                setForm({ name: "", category: "Electronics", price: "", image: "" });
              }}
            >
              Cancel Edit
            </button>
          )}
        </form>
      </div>

      {/* Right Side: Product List with Edit & Delete */}
      <div className="pm-list-box">
        <h2>Manage Products ({products.length})</h2>

        {products.length === 0 ? (
          <p className="pm-empty">Innum products add pannala machi.</p>
        ) : (
          <div className="pm-grid">
            {products.map((item, index) => (
              <div key={index} className="pm-card">
                <img src={item.image} alt={item.name} />
                <div className="pm-info">
                  <span className="pm-cat">{item.category}</span>
                  <h4>{item.name}</h4>
                  <p className="pm-price">₹{item.price}</p>
                  <div className="pm-actions">
                    <button className="btn-edit" onClick={() => handleEdit(index)}>
                      Edit
                    </button>
                    <button className="btn-delete" onClick={() => handleDelete(index)}>
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductManager;
