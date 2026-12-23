import React, { useState, useEffect } from "react";

const STATUS_OPTIONS = [
  "Order Placed",
  "Packed",
  "Shipped",
  "Out for Delivery",
  "Delivered",
];

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("myOrders") || "[]");
    setOrders(saved);
  }, []);

  const handleStatusChange = (orderId, newStatus) => {
    const updated = orders.map((order) =>
      order.orderId === orderId ? { ...order, status: newStatus } : order
    );
    setOrders(updated);
    localStorage.setItem("myOrders", JSON.stringify(updated));
  };

  const handleDeleteOrder = (orderId) => {
    const updated = orders.filter((order) => order.orderId !== orderId);
    setOrders(updated);
    localStorage.setItem("myOrders", JSON.stringify(updated));
  };

  return (
    <div style={{ maxWidth: "1000px", margin: "30px auto", padding: "20px" }}>
      <h2>Admin Orders Dashboard ({orders.length})</h2>

      {orders.length === 0 ? (
        <p style={{ color: "#777" }}>Innum entha orders-um varala machi.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          {orders.map((order) => (
            <div
              key={order.orderId}
              style={{
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "16px",
                background: "#fff",
                boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "10px" }}>
                <div>
                  <strong>Order ID: {order.orderId}</strong> • <span>{order.date}</span>
                  <div style={{ fontSize: "14px", color: "#555", marginTop: "4px" }}>
                    Customer: <strong>{order.customer?.name}</strong> ({order.customer?.phone})
                  </div>
                  <div style={{ fontSize: "13px", color: "#666" }}>
                    Address: {order.customer?.address} - {order.customer?.pincode}
                  </div>
                </div>

                <div style={{ textAlign: "right" }}>
                  <div style={{ fontWeight: "bold", fontSize: "18px", color: "#2e7d32" }}>
                    ₹{order.totalAmount}
                  </div>
                  <div style={{ fontSize: "12px", color: "#777" }}>
                    Payment: {order.customer?.payment}
                  </div>
                </div>
              </div>

              {/* Ordered Items */}
              <div style={{ background: "#f8f9fa", padding: "10px", borderRadius: "6px", margin: "12px 0", fontSize: "14px" }}>
                {order.items?.map((item, idx) => (
                  <div key={idx}>
                    • {item.name} × {item.quantity || 1} — ₹{Number(item.price) * (item.quantity || 1)}
                  </div>
                ))}
              </div>

              {/* Status Control & Delete */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
                <div>
                  <label style={{ fontSize: "14px", fontWeight: "bold", marginRight: "8px" }}>
                    Update Status:
                  </label>
                  <select
                    value={order.status}
                    onChange={(e) => handleStatusChange(order.orderId, e.target.value)}
                    style={{ padding: "6px 10px", borderRadius: "6px", border: "1px solid #ccc" }}
                  >
                    {STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={() => handleDeleteOrder(order.orderId)}
                  style={{
                    padding: "6px 12px",
                    background: "#e53935",
                    color: "#fff",
                    border: "none",
                    borderRadius: "6px",
                    cursor: "pointer",
                  }}
                >
                  Delete Order
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
