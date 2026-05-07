import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/config";

export default function Navbar() {
  const { cartItems, total } = useContext(CartContext);

  const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);

  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-success px-4">
      <span className="navbar-brand fw-bold">🛒 SHappy</span>

      <div className="ms-auto d-flex align-items-center gap-3 text-white">
        <span>Items: {totalItems}</span>
        <span>Total: ₱{total}</span>

        {/* ✅ Login Button (opens modal) */}
        <button
          className="btn btn-light btn-sm"
          data-bs-toggle="modal"
          data-bs-target="#loginModal"
        >
          Login
        </button>

        <button className="btn btn-danger btn-sm" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}