import Link from "next/link";

async function getShoes() {
  const res = await fetch(
    "https://dummyjson.com/products/category/womens-shoes"
  );
  const data = await res.json();
  return data.products;
}

export default async function women() {
  const products = await getShoes();

  return (
    <div className="grid">
      {products.map((item) => (
        <Link href={`/products/${item.id}`} key={item.id} className="product-card">
          <img src={item.thumbnail} alt={item.title} />
          <h3>{item.title}</h3>
          <p>₹{item.price}</p>
        </Link>
      ))}
    </div>
  );
}