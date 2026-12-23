import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import CheckoutModal from "./CheckoutModal";

function Cart() {
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );
  const [showCheckout, setShowCheckout] = useState(false);
  const navigate = useNavigate();

  const increase = (index) => {
    const updatedCart = [...cart];
    updatedCart[index].quantity = (updatedCart[index].quantity || 1) + 1;
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const decrease = (index) => {
    const updatedCart = [...cart];
    if ((updatedCart[index].quantity || 1) > 1) {
      updatedCart[index].quantity -= 1;
    }
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const removeProduct = (index) => {
    const updatedCart = cart.filter((_, i) => i !== index);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price) * (item.quantity || 1),
    0
  );

  const handleOrderSuccess = (newOrder) => {
    setShowCheckout(false);
    setCart([]);
    localStorage.removeItem("cart");
    alert(`Order Placed! Order ID: ${newOrder.orderId}`);
    navigate("/track-order");
  };

  return (
    <div style={{ padding: "20px", maxWidth: "700px", margin: "0 auto" }}>
      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (
        <h3>Your Cart is Empty</h3>
      ) : (
        cart.map((item, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: "1px solid #ddd",
              padding: "10px 0",
              gap: "10px"
            }}
          >
            <img src={item.image} alt={item.name} style={{ width: "60px", height: "60px", objectFit: "cover" }} />
            <h4 style={{ flex: 1 }}>{item.name}</h4>
            <p>₹{item.price}</p>
            <div>
              <button onClick={() => decrease(index)}>-</button>
              <span style={{ margin: "0 8px" }}>{item.quantity || 1}</span>
              <button onClick={() => increase(index)}>+</button>
            </div>
            <button onClick={() => removeProduct(index)}>Remove</button>
          </div>
        ))
      )}

      <h2>Total: ₹{total}</h2>

      {cart.length > 0 && (
        <button
          onClick={() => setShowCheckout(true)}
          style={{ padding: "10px 20px", background: "#1976d2", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }}
        >
          Proceed to Checkout
        </button>
      )}

      {showCheckout && (
        <CheckoutModal
          cartItems={cart}
          onClose={() => setShowCheckout(false)}
          onOrderSuccess={handleOrderSuccess}
        />
      )}
    </div>
  );
}

export default Cart;
