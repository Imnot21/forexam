import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="card shadow-sm h-100">
      <div className="card-body text-center">
        <h5 className="card-title">{product.name}</h5>
        <p className="card-text">₱{product.price}</p>

        <button
          onClick={() => addToCart(product)}
          className="btn btn-primary w-100"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}