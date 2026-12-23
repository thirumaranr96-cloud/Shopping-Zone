import React, { useEffect, useState } from "react";
import axios from "axios";

const OrderTracking = () => {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:8000/data")
      .then((res) => setOrders(res.data))
      .catch((err) => console.log(err));
  }, []);

  const filteredValue = orders.filter((item) =>
    item.orderID.toString().includes(search)
  );

  const getCurrent = (status = "") => {
    const s = status.toLowerCase();
    if (s.includes("deliver")) return 3;
    if (s.includes("ship")) return 2;
    if (s.includes("transit")) return 1;
    return 0;
  };

  return (
    <div className="wrap">
      <h1 className="title">Track your order</h1>
      <input
        className="search"
        placeholder="Enter order ID (example: 101)"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredValue.length === 0 && (
        <p className="empty">No order found. Check the order ID and try again.</p>
      )}

      {filteredValue.map((i) => {
        const steps = [
          { title: "Order placed", text: `${i.orderLoc} · ${i.orderDate}, ${i.OrderTime}` },
          { title: "In transit", text: `${i.orderTransitLOc} · ${i.orderTransitDate}, ${i.orderTransitTime}` },
          { title: "Shipped", text: `${i.orderShipmentLoc} · ${i.orderShipedDate}, ${i.orderShipedTime}` },
          { title: "Delivered", text: `${i.orderLoc} · ${i.orderDeliveredDate}, ${i.orderDeliveredTime}` },
        ];
        const current = getCurrent(i.orderStatus);

        return (
          <div className="order" key={i.orderID}>
            <div className="hero">
              <div className="product-img">{i.orderProductImg}</div>
              <div>
                <h2>{i.orderProduct}</h2>
                <p>Order #{i.orderID}</p>
                <span className="badge">{i.orderStatus}</span>
              </div>
            </div>

            <div className="card">
              <h3>Order details</h3>
              <div className="grid">
                <div><small>Customer</small><strong>{i.ordername}</strong></div>
                <div><small>Contact</small><strong>{i.ordercontact}</strong></div>
                <div><small>Location</small><strong>{i.orderLoc}</strong></div>
                <div><small>Amount</small><strong>₹{i.orderprice}</strong></div>
                <div><small>Payment</small><strong>{i.orderPay}</strong></div>
              </div>
            </div>

            <div className="card">
              <h3>Tracking</h3>
              <ul className="timeline">
                {steps.map((step, index) => (
                  <li
                    key={step.title}
                    className={
                      "step " +
                      (index < current ? "done" : index === current ? "current" : "")
                    }
                  >
                    <div className="dot">{index < current ? "✓" : index + 1}</div>
                    <div>
                      <h4>{step.title}</h4>
                      <p>{step.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div> 
        );
      })}
    </div>
  );
};

export default OrderTracking;