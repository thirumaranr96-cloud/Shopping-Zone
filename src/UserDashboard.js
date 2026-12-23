import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './UserDashboard.css';
import { Link } from "react-router-dom";

function UserDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");

  // Sample User Profile State
  const [profile, setProfile] = useState({
    name: "Thirumaran",
    email: "thirumaranR96@gmail.com",
    phone: "+91 8608483736",
    address: "Anna Nagar, Chennai, Tamil Nadu"
  });

  // Sample Orders Data
  const orders = [
    { id: "#ORD-1024", item: "Wireless Headphones", date: "20 Dec 2026", price: 1299, status: "Delivered" },
    { id: "#ORD-1025", item: "Red Nike Running Shoes", date: "21 Dec 2026", price: 2499, status: "Shipped" },
    { id: "#ORD-1026", item: "Smart Fitness Watch", date: "22 Dec 2026", price: 1999, status: "Processing" }
  ];

  const handleProfileSave = (e) => {
    e.preventDefault();
    alert("Profile Updated Successfully!");
  };

  const handleLogout = () => {
    alert("Logged out!");
    navigate("/login");
  };

  return (
    <div className="dash-wrapper">
      {/* Left Sidebar */}
      <aside className="dash-sidebar">
        <div className="dash-user-card">
          <div className="dash-avatar">{profile.name.charAt(0)}</div>
          <h4>{profile.name}</h4>
          <p>{profile.email}</p>
        </div>

        <ul className="dash-menu">
          <li className={activeTab === "overview" ? "active" : ""} onClick={() => setActiveTab("overview")}>
            Dashboard Overview
          </li>
          <li className={activeTab === "orders" ? "active" : ""} onClick={() => setActiveTab("orders")}>
            My Orders ({orders.length})
          </li>
          <li className={activeTab === "profile" ? "active" : ""} onClick={() => setActiveTab("profile")}>
            Profile Settings
          </li>
          <li className="dash-logout" onClick={handleLogout}>
            Logout
          </li>
        </ul>
      </aside>

      {/* Right Content Area */}
      <main className="dash-main">
        {/* TAB 1: OVERVIEW */}
        {activeTab === "overview" && (
          <div>
            <h2>Welcome back, {profile.name}!</h2>

            {/* Summary Stat Cards */}
            <div className="dash-stats">
              <div className="stat-card">
                <h3>{orders.length}</h3>
                <p>Total Orders</p>
              </div>
              <div className="stat-card">
                <h3>₹5,797</h3>
                <p>Total Spent</p>
              </div>
              <div className="stat-card">
                <h3>4</h3>
                <p>Wishlist Items</p>
              </div>
            </div>

            {/* Recent Orders Table */}
            <h3 className="sub-heading">Recent Orders</h3>
            <div className="table-responsive">
              <table className="dash-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Product</th>
                    <th>Date</th>
                    <th>Price</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((ord) => (
                    <tr key={ord.id}>
                      <td>{ord.id}</td>
                      <td>{ord.item}</td>
                      <td>{ord.date}</td>
                      <td>₹{ord.price}</td>
                      <td>
                        <span className={`status-badge ${ord.status.toLowerCase()}`}>
                          {ord.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: MY ORDERS */}
        {activeTab === "orders" && (
          <div>
            <h2>My Orders</h2>
            <div className="order-cards">
              {orders.map((ord) => (
                <div key={ord.id} className="order-item-card">
                  <div>
                    <h4>{ord.item}</h4>
                    <p>Order ID: {ord.id} • Placed on {ord.date}</p>
                  </div>
                  <div className="order-right">
                    <span className="order-price">₹{ord.price}</span>
                    <span className={`status-badge ${ord.status.toLowerCase()}`}>{ord.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: PROFILE SETTINGS */}
        {activeTab === "profile" && (
          <div>
            <h2>Edit Profile</h2>
            <form onSubmit={handleProfileSave} className="dash-profile-form">
              <label>Full Name</label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              />

              <label>Email</label>
              <input
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              />

              <label>Phone Number</label>
              <input
                type="text"
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
              />
              <Link to="/ProductManager">
  <button>Manage Products</button>
</Link>

              <label>Delivery Address</label>
              <textarea
                rows="3"
                value={profile.address}
                onChange={(e) => setProfile({ ...profile, address: e.target.value })}
              />

              <button type="submit">Save Changes</button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}

export default UserDashboard;
