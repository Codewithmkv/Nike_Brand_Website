import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import './CartPage.css';

function CartPage() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    // Load cart from localStorage
    const savedCart = JSON.parse(localStorage.getItem("cartItems")) || [];
    setCartItems(savedCart);
  }, []);

  return (
    <div className="cart-page" style={{ padding: "20px" }}>
      <h1>Cart Items</h1>

      {cartItems.length === 0 ? (
        <div>
          <p>Your cart is empty.</p>
          <Link to="/">Go Back to Products</Link>
        </div>
      ) : (
        <div>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {cartItems.map((item, index) => (
              <li
                key={index}
                style={{
                  display: "flex",
                  alignItems: "center",
                  marginBottom: "20px",
                  borderBottom: "1px solid #ccc",
                  paddingBottom: "10px",
                }}
              >
                <img
                  src={item.thumbnail} // thumbnail from DummyJSON
                  alt={item.title}
                  style={{ width: "80px", marginRight: "20px" }}
                />
                <div>
                  <h3>{item.title}</h3>
                  <p>₹{(item.price * 83).toFixed(2)}</p>
                </div>
              </li>
            ))}
          </ul>
          <Link to="/">
            <button style={{ padding: "10px 20px" }}>Continue Shopping</button>
          </Link>
        </div>
      )}
    </div>
  );
}

export default CartPage;
