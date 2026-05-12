import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Checkout() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState("form"); // "form" | "success"
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({ name: "", address: "", payment: "cod" });
  const [orderNum, setOrderNum] = useState("");
  const { cartItems, total, clearCart } = useContext(CartContext);

  const openModal = () => {
    setStep("form");
    setErrors({});
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setStep("form");
    setForm({ name: "", address: "", payment: "cod" });
    setErrors({});
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Please enter your name.";
    if (!form.address.trim()) newErrors.address = "Please enter a delivery address.";
    return newErrors;
  };

  const handlePlaceOrder = () => {
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    const num = "#ORD-" + Math.floor(100000 + Math.random() * 900000);
    setOrderNum(num);
    clearCart();
    setStep("success");
  };

  const paymentLabels = {
    cod: "Cash on Delivery",
    gcash: "GCash",
    card: "Credit / Debit Card",
  };

  return (
    <>
      <button
        onClick={openModal}                        // ✅ Fixed: was setIsOpen(false)
        className="btn mt-2 ms-2"
        style={{ backgroundColor: "#9b59b6", color: "white", border: "none" }}
        disabled={cartItems.length === 0}
      >
        Checkout
      </button>

      {isOpen && (
        <div style={overlayStyle}>
          <div style={modalStyle}>

            {/* Header */}
            <h3 style={headerStyle}>
              {step === "success" ? "✓ Order confirmed" : "🛒 Checkout"}
            </h3>

            {/* FORM STEP */}
            {step === "form" && (
              <>
                {cartItems.length === 0 ? (
                  <p style={{ color: "#4a3660" }}>Your cart is empty.</p>
                ) : (
                  <>
                    <div style={itemListStyle}>
                      {cartItems.map((item) => (
                        <div key={item.id} style={itemRowStyle}>
                          <span>
                            <strong>{item.name}</strong> × {item.qty}
                          </span>
                          <span>₱{(item.price * item.qty).toLocaleString()}</span>
                        </div>
                      ))}
                    </div>

                    <hr style={{ borderColor: "#d8bfd8", margin: "12px 0" }} />

                    <div style={totalRowStyle}>
                      <strong>Total</strong>
                      <strong style={{ color: "#6b3fa0" }}>
                        ₱{total.toLocaleString()}
                      </strong>
                    </div>

                    <div style={{ marginTop: "20px" }}>
                      <label style={labelStyle}>Full name</label>
                      <input
                        name="name"
                        type="text"
                        style={{
                          ...inputStyle,
                          borderColor: errors.name ? "#e74c3c" : "#d8bfd8",
                        }}
                        placeholder="Juan dela Cruz"
                        value={form.name}
                        onChange={handleChange}
                      />
                      {errors.name && <p style={errorStyle}>{errors.name}</p>}

                      <label style={labelStyle}>Delivery address</label>
                      <input
                        name="address"
                        type="text"
                        style={{
                          ...inputStyle,
                          borderColor: errors.address ? "#e74c3c" : "#d8bfd8",
                        }}
                        placeholder="123 Rizal St, Quezon City"
                        value={form.address}
                        onChange={handleChange}
                      />
                      {errors.address && <p style={errorStyle}>{errors.address}</p>}

                      <label style={labelStyle}>Payment method</label>
                      <select
                        name="payment"
                        style={inputStyle}
                        value={form.payment}
                        onChange={handleChange}
                      >
                        <option value="cod">Cash on Delivery</option>
                        <option value="gcash">GCash</option>
                        <option value="card">Credit / Debit Card</option>
                      </select>
                    </div>
                  </>
                )}

                <div style={btnRowStyle}>
                  <button onClick={closeModal} style={cancelButtonStyle}>
                    Cancel
                  </button>
                  {cartItems.length > 0 && (
                    <button onClick={handlePlaceOrder} style={confirmButtonStyle}>
                      Place order
                    </button>
                  )}
                </div>
              </>
            )}

            {/* SUCCESS STEP */}
            {step === "success" && (
              <div style={{ textAlign: "center", padding: "12px 0" }}>
                <div style={successIconStyle}>✓</div>
                <h4 style={{ color: "#2ecc71", marginBottom: "6px" }}>
                  Order placed!
                </h4>
                <p style={{ color: "#4a3660", fontSize: "14px" }}>
                  Your items are on their way.
                </p>
                <p style={orderNumStyle}>{orderNum}</p>
                <p style={{ fontSize: "13px", color: "#7f8c8d", marginTop: "12px" }}>
                  {form.name} · {form.address}
                  <br />
                  {paymentLabels[form.payment]}
                </p>
                <div style={btnRowStyle}>
                  <button onClick={closeModal} style={confirmButtonStyle}>
                    Continue shopping
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}
    </>
  );
}

// ── Styles ──────────────────────────────────────────────
const overlayStyle = {
  position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
  backgroundColor: "rgba(107, 63, 160, 0.4)",
  display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000,
};
const modalStyle = {
  backgroundColor: "#f5f0fa", borderRadius: "12px", padding: "30px",
  width: "90%", maxWidth: "450px", maxHeight: "90vh", overflowY: "auto",
  boxShadow: "0 8px 32px rgba(107,63,160,0.3)", border: "2px solid #d8bfd8",
};
const headerStyle = { color: "#6b3fa0", marginBottom: "20px" };
const itemListStyle = { maxHeight: "200px", overflowY: "auto" };
const itemRowStyle = {
  display: "flex", justifyContent: "space-between",
  padding: "8px 0", borderBottom: "1px solid #e6d5f2", color: "#4a3660",
};
const totalRowStyle = {
  display: "flex", justifyContent: "space-between",
  fontSize: "1.1rem", marginTop: "4px",
};
const labelStyle = {
  display: "block", marginTop: "12px", marginBottom: "4px",
  color: "#6b3fa0", fontWeight: "500",
};
const inputStyle = {
  width: "100%", padding: "10px 12px", borderRadius: "8px",
  border: "1px solid #d8bfd8", backgroundColor: "#fff", outline: "none",
};
const errorStyle = { color: "#e74c3c", fontSize: "12px", marginTop: "4px" };
const btnRowStyle = { marginTop: "24px", display: "flex", gap: "10px" };
const cancelButtonStyle = {
  flex: 1, padding: "10px", borderRadius: "8px",
  border: "1px solid #d8bfd8", backgroundColor: "white",
  color: "#6b3fa0", cursor: "pointer",
};
const confirmButtonStyle = {
  flex: 1, padding: "10px", borderRadius: "8px",
  border: "none", backgroundColor: "#9b59b6",
  color: "white", cursor: "pointer", fontWeight: "500",
};
const successIconStyle = {
  width: "56px", height: "56px", borderRadius: "50%",
  backgroundColor: "#eafaf1", color: "#2ecc71",
  display: "flex", alignItems: "center", justifyContent: "center",
  fontSize: "26px", margin: "0 auto 16px",
};
const orderNumStyle = {
  display: "inline-block", marginTop: "10px",
  padding: "4px 14px", borderRadius: "8px",
  backgroundColor: "#ede7f6", fontSize: "13px", color: "#6b3fa0", fontWeight: "500",
};