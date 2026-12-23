import React, { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./Pages/Home";
import Cart from "./Pages/Cart";
import OrderTracking from "./Pages/OrderTracking";

const DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: "Coco Perfume",
    category: "Beauty & Fragrance",
    price: 8999,
    image: "/image/coco.jpg"
  },
  {
    id: 2,
    name: "Sunglasses",
    category: "Accessories",
    price: 799,
    image: "/image/glass.jpg"
  },
  {
    id: 3,
    name: " Headphones",
    category: "Electronics",
    price: 2499,
    image: "/image/headphone.jpg"
  },
  {
    id: 4,
    name: "Laptop Pro",
    category: "Electronics",
    price: 54999,
    image: "/image/laptop.jpg"
  },
  {
    id: 5,
    name: "Red Running Shoes",
    category: "Footwear",
    price: 3999,
    image: "/image/shoes.jpg"
  },
  {
    id: 6,
    name: " Camera Kit",
    category: "Electronics",
    price: 64999,
    image: "/image/sony.jpg"
  },
  {
    id: 7,
    name: " T-Shirt Pack",
    category: "Fashion",
    price: 699,
    image: "/image/tshirt.jpg"
  },
  {
    id: 8,
    name: " Leather Wallet",
    category: "Accessories",
    price: 599,
    image: "/image/wallet.jpg"
  },
  {
    id: 9,
    name: " Smart Watch",
    category: "Electronics",
    price: 2999,
    image: "/image/watchs.jpg"
  },
  {
    id: 10,
    name: "SmallBag",
    category: "things",
    price: 1599,
    image: "/image/bag.jpg"
  }
];



function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("products") || "[]");
    setProducts([...DEFAULT_PRODUCTS, ...saved]);
  }, []);

  return (
    <div>
      <nav style={{ display: "flex", justifyContent: "space-between", padding: "15px 20px", background: "#222", color: "#fff" }}>
        <Link to="/" style={{ color: "#fff", textDecoration: "none", fontWeight: "bold", fontSize: "18px" }}>
          Shopping Zone
        </Link>
        <div style={{ display: "flex", gap: "15px" }}>
          <Link to="/" style={{ color: "#fff", textDecoration: "none" }}>Home</Link>
          <Link to="/cart" style={{ color: "#fff", textDecoration: "none" }}>Cart</Link>
          <Link to="/track-order" style={{ color: "#fff", textDecoration: "none" }}>Track Order</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home products={products} />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/track-order" element={<OrderTracking />} />
      </Routes>
    </div>
  );
}

export default App;
