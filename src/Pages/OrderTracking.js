import React, { useState, useEffect } from "react";

function OrderTracking() {
  const [orders, setOrders] = useState([]);
  const [searchId, setSearchId] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("myOrders") || "[]");
    setOrders(saved);
    if (saved.length > 0) setSelectedOrder(saved[0]);
  }, []);

  const handleTrack = (e) => {
    e.preventDefault();
    const found = orders.find(
      (o) => o.orderId?.toLowerCase() === searchId.trim().toLowerCase()
    );
    if (found) setSelectedOrder(found);
    else alert("Order ID not found!");
  };

  const markDelivered = (orderId) => {
    const updated = orders.map((o) =>
      o.orderId === orderId ? { ...o, status: "Delivered" } : o
    );
    setOrders(updated);
    setSelectedOrder({ ...selectedOrder, status: "Delivered" });
    localStorage.setItem("myOrders", JSON.stringify(updated));
  };

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <h1>Track Your Order</h1>

      <form onSubmit={handleTrack} style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Enter Order ID (e.g. ORD123456)"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
          style={{ flex: 1, padding: "8px" }}
        />
        <button type="submit" style={{ padding: "8px 16px", cursor: "pointer" }}>Track</button>
      </form>

      {selectedOrder ? (
        <div style={{ border: "1px solid #ddd", borderRadius: "8px", padding: "16px" }}>
          <h3>Order ID: {selectedOrder.orderId}</h3>
          <p>
            <strong>Delivery Status:</strong>{" "}
            <span style={{ color: selectedOrder.status === "Delivered" ? "green" : "orange", fontWeight: "bold" }}>
              {selectedOrder.status === "Delivered" ? "✅ Delivered" : `🚚 ${selectedOrder.status} (Not Delivered Yet)`}
            </span>
          </p>
          <p><strong>Date:</strong> {selectedOrder.date}</p>
          <p><strong>Total Amount:</strong> ₹{selectedOrder.totalAmount} ({selectedOrder.customer?.payment})</p>
          <p>
            <strong>Delivery Address:</strong> {selectedOrder.customer?.name} ({selectedOrder.customer?.phone}),{" "}
            {selectedOrder.customer?.address} - {selectedOrder.customer?.pincode}
          </p>

          {selectedOrder.status !== "Delivered" && (
            <button
              onClick={() => markDelivered(selectedOrder.orderId)}
              style={{ marginTop: "10px", padding: "8px 14px", background: "#2e7d32", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }}
            >
              Mark as Delivered
            </button>
          )}
        </div>
      ) : (
        <p>No orders found yet.</p>
      )}
    </div>
  );
}

export default OrderTracking;
