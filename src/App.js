import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Home from "./Pages/Home";
import Cart from "./Pages/Cart";
import Header from "./Header";
import AddProduct from "./Pages/AddProduct";
import Checkout from "./Pages/Checkout";
import Shop from "./Pages/Shop.js";
import Login from "./Login.js";
import ProductManager from "./ProductManager.js";
import UserDashboard from "./UserDashboard.js";

function App() {
  return (
    <>
      <Header />

      <Routes>
        {/* First default page Login */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />

        {/* Home & Shop/Category routes */}
        <Route path="/home" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/category" element={<Shop />} />

        {/* Add Product (Rendu spelling-um work aagura maari) */}
        <Route path="/add-product" element={<AddProduct />} />
        <Route path="/addproduct" element={<AddProduct />} />

        {/* Other Pages */}
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/product-manager" element={<ProductManager />} />
        <Route path="/dashboard" element={<UserDashboard />} />

        {/* Thappana URL pota Login-ku redirect aagum */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
