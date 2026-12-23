
import React, { useState } from "react";
import "./Checkout.css";

function Checkout() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const total = cart.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const placeOrder = (e) => {
    e.preventDefault();

    alert("Order Placed Successfully!");

    localStorage.removeItem("cart");

    window.location.href = "/";
  };

  return (
    <div className="checkout">
      <h2>Checkout</h2>

      <h3>Order Total: ₹{total}</h3>

      <form onSubmit={placeOrder}>
        <input
          type="text"
          placeholder="Customer Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="tel"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        <textarea
          placeholder="Delivery Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
        />

        <button type="submit">Place Order</button>
      </form>
    </div>
  );
}

export default Checkout;
