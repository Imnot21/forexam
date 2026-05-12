import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import Checkout from "./Checkout";

export default function Cart() {
  const {
    cartItems,
    total,
    addToCart,
    decreaseQty,
    removeFromCart,
    clearCart,
  } = useContext(CartContext);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">🛒 Your Cart</h2>

      {cartItems.length === 0 && (
        <div className="alert alert-info">Your cart is empty.</div>
      )}

      {cartItems.map((item) => (
        <div className="card mb-3 shadow-sm" key={item.id}>
          <div className="card-body d-flex justify-content-between align-items-center">

            <div>
              <h5 className="mb-1">{item.name}</h5>
              <p className="mb-0 text-muted" style={{ fontSize: "14px" }}>
                ₱{item.price.toLocaleString()} × {item.qty}
              </p>
              <p className="mb-0 fw-semibold" style={{ color: "#6b3fa0" }}>
                ₱{(item.price * item.qty).toLocaleString()}   {/* ✅ line total */}
              </p>
            </div>

            <div className="btn-group">
              <button
                onClick={() => addToCart(item)}
                className="btn btn-sm btn-success"
              >
                +
              </button>

              <button
                onClick={() => decreaseQty(item.id)}
                className="btn btn-sm btn-warning"
              >
                −
              </button>

              <button
                onClick={() => removeFromCart(item.id)}
                className="btn btn-sm btn-danger"
              >
                Remove
              </button>
            </div>

          </div>
        </div>
      ))}

      {cartItems.length > 0 && (
        <div className="mt-4 d-flex align-items-center justify-content-between flex-wrap gap-2">
          <h4 className="mb-0">
            Total:{" "}
            <span style={{ color: "#6b3fa0" }}>
              ₱{total.toLocaleString()}   {/* ✅ formatted total */}
            </span>
          </h4>

          <div className="d-flex gap-2">
            <button onClick={clearCart} className="btn btn-outline-danger">
              Clear Cart
            </button>

            <Checkout />  {/* ✅ Checkout sits beside Clear Cart */}
          </div>
        </div>
      )}
    </div>
  );
}