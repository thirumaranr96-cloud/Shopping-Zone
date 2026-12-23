import React, { useState, useEffect } from 'react';

const defaultProducts = [
  { id: 1, name: "Shoes", category: "Fashion", price: 599, image: "./image/shoes.jpg" },
  { id: 2, name: "Watch", category: "Accessories", price: 1499, image: "./image/watchs.jpg" },
  { id: 3, name: "Bag", category: "Accessories", price: 799, image: "./image/bag.jpg" },
  { id: 4, name: "Headphones", category: "Electronics", price: 1299, image: "./image/headphone.jpg" },
  { id: 5, name: "Sunglasses", category: "Accessories", price: 599, image: "./image/glass.jpg" },
  { id: 6, name: "T-Shirt", category: "Fashion", price: 499, image: "./image/tshirt.jpg" },
  { id: 7, name: "Laptop", category: "Electronics", price: 45999, image: "./image/laptop.jpg" },
  { id: 8, name: "Camera", category: "Electronics", price: 22999, image: "./image/sony.jpg" }
];

function Shop() {
  const [products, setProducts] = useState(defaultProducts);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const saved = JSON.parse(sessionStorage.getItem("products")) || [];
    if (saved.length > 0) {
      setProducts([...defaultProducts, ...saved]);
    }
  }, []);

  const filtered = products.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "30px 5%" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "25px" }}>
        <h2>All Products ({filtered.length})</h2>
        <input
          type="text"
          placeholder="Search product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "8px 14px", width: "260px", borderRadius: "6px", border: "1px solid #ccc" }}
        />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "20px" }}>
        {filtered.map((item, idx) => (
          <div key={idx} style={{ border: "1px solid #e0e0e0", borderRadius: "8px", padding: "12px", textAlign: "center", background: "#fff" }}>
            <img src={item.image} alt={item.name} style={{ width: "100%", height: "180px", objectFit: "cover", borderRadius: "6px" }} />
            <h4 style={{ margin: "12px 0 6px" }}>{item.name}</h4>
            <p style={{ fontWeight: "bold", marginBottom: "12px" }}>₹{item.discountedPrice || item.price}</p>
            <button style={{ background: "#000", color: "#fff", border: "none", padding: "8px 16px", borderRadius: "4px", cursor: "pointer" }}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Shop;
