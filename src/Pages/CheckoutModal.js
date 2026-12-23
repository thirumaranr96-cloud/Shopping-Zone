import React, { useState } from "react";

function CheckoutModal({ cartItems = [], onClose, onOrderSuccess }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [pincode, setPincode] = useState("");
  const [payment, setPayment] = useState("COD");

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + Number(item.price || 0) * (item.quantity || 1),
    0
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const orderId = "ORD" + Math.floor(100000 + Math.random() * 900000);

    const newOrder = {
      orderId,
      customer: { name, phone, address, pincode, payment },
      items: cartItems,
      totalAmount,
      status: "Order Placed",
      date: new Date().toLocaleDateString("en-IN"),
    };

    const existing = JSON.parse(localStorage.getItem("myOrders") || "[]");
    localStorage.setItem("myOrders", JSON.stringify([newOrder, ...existing]));

    if (onOrderSuccess) onOrderSuccess(newOrder);
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000 }}>
      <div style={{ background: "#fff", padding: "20px", borderRadius: "8px", width: "90%", maxWidth: "400px" }}>
        <h2>Checkout</h2>

        <div style={{ background: "#f5f5f5", padding: "10px", borderRadius: "6px", marginBottom: "12px" }}>
          {cartItems.map((item, i) => (
            <p key={i} style={{ margin: "4px 0", fontSize: "14px" }}>
              {item.name} (x{item.quantity || 1}) - ₹{item.price * (item.quantity || 1)}
            </p>
          ))}
          <h4 style={{ margin: "8px 0 0" }}>Total: ₹{totalAmount}</h4>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} required style={{ padding: "8px" }} />
          <input type="tel" placeholder="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} required style={{ padding: "8px" }} />
          <textarea placeholder="Delivery Address" value={address} onChange={(e) => setAddress(e.target.value)} required style={{ padding: "8px" }} />
          <input type="text" placeholder="Pincode" value={pincode} onChange={(e) => setPincode(e.target.value)} required style={{ padding: "8px" }} />
          <select value={payment} onChange={(e) => setPayment(e.target.value)} style={{ padding: "8px" }}>
            <option value="COD">Cash on Delivery</option>
            <option value="UPI">UPI / GPay</option>
          </select>

          <div style={{ display: "flex", gap: "10px" }}>
            <button type="submit" style={{ flex: 1, padding: "10px", background: "#2e7d32", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }}>
              Confirm Order
            </button>
            <button type="button" onClick={onClose} style={{ flex: 1, padding: "10px", cursor: "pointer" }}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CheckoutModal;
