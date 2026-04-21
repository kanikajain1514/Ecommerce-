import Link from "next/link";


async function getproducts() {
  const res1 = await fetch(
    "https://dummyjson.com/products/category/mens-shoes"
  );

  const res2 = await fetch(
    "https://dummyjson.com/products/category/womens-shoes"
  );

  const data1 = await res1.json();
  const data2 = await res2.json();

  return [...data1.products, ...data2.products];
}

export default async function Products() {
  const products = await getproducts();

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