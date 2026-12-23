
import React, { useState } from "react";
import "./Cart.css";

function Cart() {
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );

  const increase = (index) => {
    const updatedCart = [...cart];
    updatedCart[index].quantity =
      (updatedCart[index].quantity || 1) + 1;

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
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  return (
    <div className="cart">
      <h1>Shopping Cart</h1>

      {cart.length === 0 ? (
        <h3>Your Cart is Empty</h3>
      ) : (
        cart.map((item, index) => (
          <div className="cart-item" key={index}>
            <img src={item.image} alt={item.name} />

            <h3>{item.name}</h3>

            <p>₹{item.price}</p>

            <button onClick={() => decrease(index)}>-</button>

            <span>{item.quantity || 1}</span>

            <button onClick={() => increase(index)}>+</button>

            <button onClick={() => removeProduct(index)}>
              Remove
            </button>
          </div>
        ))
      )}

      <h2>Total: ₹{total}</h2>
      <button onClick={() => window.location.href = "/checkout"}>
  Proceed to Checkout
</button>
    </div>
  );
}

export default Cart;
