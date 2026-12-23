import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import CheckoutModal from "./CheckoutModal";

function Home({ products = [] }) {
  const [buyItem, setBuyItem] = useState(null);
  const navigate = useNavigate();

  const handleAddToCart = (product) => {
    const existingCart = JSON.parse(localStorage.getItem("cart") || "[]");
    const foundIndex = existingCart.findIndex((item) => item.id === product.id);

    if (foundIndex > -1) {
      existingCart[foundIndex].quantity = (existingCart[foundIndex].quantity || 1) + 1;
    } else {
      existingCart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(existingCart));
    alert(`${product.name} added to cart!`);
  };

  const handleBuyNow = (product) => {
    setBuyItem([{ ...product, quantity: 1 }]);
  };

  const handleOrderSuccess = (newOrder) => {
    setBuyItem(null);
    alert(`Order Placed! Your Order ID: ${newOrder.orderId}`);
    navigate("/track-order");
  };

  return (
    <div style={{ padding: "20px", maxWidth: "1100px", margin: "0 auto" }}>
      <h2>All Products ({products.length})</h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "16px" }}>
        {products.map((product, index) => (
          <div key={product.id || index} style={{ border: "1px solid #ddd", borderRadius: "8px", padding: "12px", textAlign: "center" }}>
            <img
              src={product.image}
              alt={product.name}
              style={{ width: "100%", height: "160px", objectFit: "cover", borderRadius: "6px" }}
            />
            <h4 style={{ margin: "10px 0 5px" }}>{product.name}</h4>
            <p style={{ color: "#666", fontSize: "13px", margin: "0 0 8px" }}>{product.category}</p>
            <p style={{ fontWeight: "bold", fontSize: "16px", margin: "0 0 10px" }}>₹{product.price}</p>

            <div style={{ display: "flex", gap: "8px" }}>
              <button
                onClick={() => handleAddToCart(product)}
                style={{ flex: 1, padding: "8px", cursor: "pointer" }}
              >
                Add to Cart
              </button>
              <button
                onClick={() => handleBuyNow(product)}
                style={{ flex: 1, padding: "8px", background: "#2e7d32", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }}
              >
                Buy Now
              </button>
            </div>
          </div>
        ))}
      </div>

      {buyItem && (
        <CheckoutModal
          cartItems={buyItem}
          onClose={() => setBuyItem(null)}
          onOrderSuccess={handleOrderSuccess}
        />
      )}
    </div>
  );
}

export default Home;
