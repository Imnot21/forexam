import ProductCard from "../components/ProductCard";

const products = [
  { id: 1, name: "Laptop", price: 30000 },
  { id: 2, name: "Phone", price: 15000 },
  { id: 3, name: "Headphones", price: 2000 },
];

export default function Home() {
  return (
    <div className="container mt-4">
      <h2 className="mb-4">Products</h2>

      <div className="row">
        {products.map(p => (
          <div className="col-md-4 mb-4" key={p.id}>
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </div>
  );
}