async function getShoes() {
  const res = await fetch(
    "https://dummyjson.com/products/category/mens-shoes"
  );
  const data = await res.json();
  return data.products;
}

export default async function S() {
  const products = await getShoes();

  return (
    <div className="grid">
      

      {products.map((item) => {
        const discountPrice = Math.round(item.price * 0.75);

        return (
          <div key={item.id} className="product-card">
            <img src={item.thumbnail} alt={item.title} />

            <h3>{item.title}</h3>

            {/* OLD PRICE */}
            <p style={{ textDecoration: "line-through", color: "gray" }}>
              ₹{item.price}
            </p>

            {/* NEW PRICE */}
            <p style={{ color: "red", fontWeight: "bold" }}>
              ₹{discountPrice} (25% OFF)
            </p>
          </div>
        );
      })}
    </div>
  );
}