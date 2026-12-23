import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import Cart from "./Pages/Cart";
import Header from "./Header";
import AddProduct from "./Pages/AddProduct";
import Checkout from "./Pages/Checkout";
import Shop from './Pages/Shop.js';
import Login from './Login.js'
import ProductManager from "./ProductManager.js";
import UserDashboard from './UserDashboard.js'
function App() {
  return (
    <>
      <Header />

      <Routes>
        {/* <Route path="/" element={<Home />} /> */}

        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/addproduct" element={<AddProduct />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/Shop"   element={<Shop/>} />
        <Route path="/Login"  element ={<Login/>}/>
        <Route path ="ProductManager" element ={<ProductManager/>}/>
        <Route path="/dashboard" element={<UserDashboard />} />
      </Routes>
    </>
  );
}

export default App;
