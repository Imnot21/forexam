import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Cart() {
  const {
    cartItems,
    total,
    addToCart,
    decreaseQty,
    removeFromCart,
    clearCart
  } = useContext(CartContext);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Your Cart</h2>

      {cartItems.length === 0 && (
        <div className="alert alert-info">Cart is empty</div>
      )}

      {cartItems.map(item => (
        <div className="card mb-3 shadow-sm" key={item.id}>
          <div className="card-body d-flex justify-content-between align-items-center">
            
            <div>
              <h5>{item.name}</h5>
              <p className="mb-1">Price: ₱{item.price}</p>
              <p className="mb-0">Qty: {item.qty}</p>
            </div>

            <div className="btn-group">
              <button
                onClick={() => addToCart(item)}
                className="btn btn-success"
              >
                +
              </button>

              <button
                onClick={() => decreaseQty(item.id)}
                className="btn btn-warning"
              >
                -
              </button>

              <button
                onClick={() => removeFromCart(item.id)}
                className="btn btn-danger"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      ))}

      <div className="mt-4">
        <h4>Total: ₱{total}</h4>

        <button
          onClick={clearCart}
          className="btn btn-danger mt-2"
        >
          Clear Cart
        </button>
      </div>
    </div>
  );
}