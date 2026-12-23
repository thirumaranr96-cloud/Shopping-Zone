
import React from "react";
import "./Home.css";

const products = [
  { id: 1, name: "Shoes", price: 999, image: "./image/shoes.jpg" },
  { id: 2, name: "Watch", price: 1499, image: "./image/watchs.jpg" },
  { id: 3, name: "Bag", price: 799, image:"./image/bag.jpg" },
  { id: 4, name: "Headphones", price: 1299, image: "./image/headphone.jpg" },
  { id: 5, name: "Sunglasses", price: 599, image: "./image/glass.jpg" },
  { id: 6, name: "T-Shirt", price: 499, image: "./image/tshirt.jpg" },
  { id: 7, name: "Laptop", price: 45999, image: "./image/laptop.jpg" },
  { id: 8, name: "Camera", price: 25999, image: "./image/sony.jpg" },
  { id: 9, name: "Perfume", price: 899, image: "./image/coco.jpg" },
  { id: 10, name: "Wallet", price: 399, image: "./image/wallet.jpg" }
];


//const savedProducts = JSON.parse(sessionStorage.getItem("products")) || [];
//const savedProducts = JSON.parse(sessionStorage.getItem("products")) || [];

//const products = [...defaultProducts, ...savedProducts];

function Home() {
  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Product Added to Cart!");
  };

  return (
    <div className="home">
      <h1>Welcome to Shopping Zone</h1>
      <p>Discover Your Favourite Products</p>

      <div className="product-container">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.name} />

            <h3>{product.name}</h3>
            <h4>₹{product.price}</h4>

            <button onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
