"use client";

import { useEffect, useState } from "react";

type CartItem = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  quantity: number;
};

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);

  // 📦 Load cart from localStorage
  const loadCart = () => {
    const storedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCart(storedCart);
  };

  useEffect(() => {
    loadCart();
  }, []);

  // ➕ Increase quantity
  const increaseQty = (id: number) => {
    const updatedCart = cart.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("storage"));
  };

  // ➖ Decrease quantity
  const decreaseQty = (id: number) => {
    const updatedCart = cart
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("storage"));
  };

  // ❌ Remove item
  const removeItem = (id: number) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("storage"));
  };

  // 💰 Total Price
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "50px" }}>
        🛒 Your cart is empty
      </h2>
    );
  }

  return (
    <div style={{ padding: "20px", maxWidth: "900px", margin: "auto" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        🛒 Your Cart
      </h1>

      {cart.map((item) => (
        <div
          key={item.id}
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "15px",
            background: "#fff",
            padding: "15px",
            borderRadius: "10px",
            boxShadow: "0 5px 10px rgba(0,0,0,0.1)",
          }}
        >
          <img
            src={item.thumbnail}
            alt={item.title}
            width={80}
            style={{ borderRadius: "8px", marginRight: "15px" }}
          />

          <div style={{ flex: 1 }}>
            <h3>{item.title}</h3>
            <p>₹ {item.price}</p>
          </div>

          {/* Quantity Controls */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <button onClick={() => decreaseQty(item.id)}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => increaseQty(item.id)}>+</button>
          </div>

          {/* Remove */}
          <button
            onClick={() => removeItem(item.id)}
            style={{
              marginLeft: "15px",
              background: "red",
              color: "#fff",
              border: "none",
              padding: "8px",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Remove
          </button>
        </div>
      ))}

      {/* Total */}
      <h2 style={{ textAlign: "right", marginTop: "20px" }}>
        Total: ₹ {totalPrice}
      </h2>
    </div>
  );
}