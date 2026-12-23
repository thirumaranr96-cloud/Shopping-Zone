import React, { useState } from 'react';

const allItems = [
  { name: "Shoes", category: "Fashion", price: 599, image: "./image/shoes.jpg" },
  { name: "T-Shirt", category: "Fashion", price: 499, image: "./image/tshirt.jpg" },
  { name: "Watch", category: "Accessories", price: 1499, image: "./image/watchs.jpg" },
  { name: "Bag", category: "Accessories", price: 799, image: "./image/bag.jpg" },
  { name: "Sunglasses", category: "Accessories", price: 599, image: "./image/glass.jpg" },
  { name: "Headphones", category: "Electronics", price: 1299, image: "./image/headphone.jpg" },
  { name: "Laptop", category: "Electronics", price: 45999, image: "./image/laptop.jpg" },
  { name: "Camera", category: "Electronics", price: 22999, image: "./image/sony.jpg" }
];

function Category() {
  const [selected, setSelected] = useState("All");
  const categories = ["All", "Electronics", "Fashion", "Accessories"];

  const items = selected === "All"
    ? allItems
    : allItems.filter(p => p.category === selected);

  return (
    <div style={{ padding: "30px 5%", textAlign: "center" }}>
      <h2>Shop by Category</h2>

      {/* Category Buttons */}
      <div style={{ display: "flex", justifyContent: "center", gap: "12px", margin: "20px 0 30px" }}>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelected(cat)}
            style={{
              padding: "8px 20px",
              borderRadius: "20px",
              border: "1px solid #000",
              background: selected === cat ? "#000" : "#fff",
              color: selected === cat ? "#fff" : "#000",
              cursor: "pointer",
              fontWeight: "600"
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Filtered Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "20px" }}>
        {items.map((item, idx) => (
          <div key={idx} style={{ border: "1px solid #ddd", borderRadius: "8px", padding: "12px", background: "#fff" }}>
            <img src={item.image} alt={item.name} style={{ width: "100%", height: "170px", objectFit: "cover", borderRadius: "6px" }} />
            <p style={{ fontSize: "12px", color: "#666", marginTop: "8px" }}>{item.category}</p>
            <h4 style={{ margin: "4px 0" }}>{item.name}</h4>
            <p style={{ fontWeight: "bold" }}>₹{item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Category;
