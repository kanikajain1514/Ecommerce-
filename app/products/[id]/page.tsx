"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
};

type CartItem = Product & { quantity: number };

export default function ProductDetail() {
  const params = useParams();
  const id = params?.id as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);

  const fetchProduct = async () => {
    try {
      const res = await fetch(`https://dummyjson.com/products/${id}`);
      if (!res.ok) throw new Error("Failed to fetch product");
      const data = await res.json();
      setProduct(data);
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) fetchProduct();
  }, [id]);

  // 🛒 Add to Cart Logic
  const handleAddToCart = () => {
    if (!product) return;

    const existingCart: CartItem[] = JSON.parse(
      localStorage.getItem("cart") || "[]"
    );

    const itemIndex = existingCart.findIndex(
      (item) => item.id === product.id
    );

    if (itemIndex > -1) {
      existingCart[itemIndex].quantity += 1;
    } else {
      existingCart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(existingCart));
    setAdded(true);

    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) {
    return <h2 style={{ textAlign: "center", marginTop: "50px" }}>Loading...</h2>;
  }

  if (error) {
    return (
      <h2 style={{ textAlign: "center", color: "red", marginTop: "50px" }}>
        {error}
      </h2>
    );
  }

  if (!product) {
    return <h2 style={{ textAlign: "center" }}>No Product Found</h2>;
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f5f5",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: "15px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
          maxWidth: "900px",
          width: "100%",
          display: "flex",
          flexWrap: "wrap",
        }}
      >
        {/* Image */}
        <div style={{ flex: "1 1 400px", padding: "20px" }}>
          <img
            src={product.thumbnail}
            alt={product.title}
            style={{ width: "100%", borderRadius: "10px" }}
          />
        </div>

        {/* Details */}
        <div style={{ flex: "1 1 400px", padding: "30px" }}>
          <h1>{product.title}</h1>
          <p style={{ color: "#555", margin: "15px 0" }}>
            {product.description}
          </p>

          <h2 style={{ color: "#2e7d32" }}>₹ {product.price}</h2>

          <button
            onClick={handleAddToCart}
            style={{
              marginTop: "20px",
              padding: "12px",
              width: "100%",
              background: added ? "#2e7d32" : "#000",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            {added ? "✔ Added to Cart" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}