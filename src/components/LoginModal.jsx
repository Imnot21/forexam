
import { useState } from "react";
import { auth } from "../firebase/config";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} from "firebase/auth";
import { db } from "../firebase/config";
import { doc, setDoc } from "firebase/firestore";


export default function LoginModal() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Login successful");
    } catch (err) {
      alert(err.message);
    }
  };

const handleRegister = async () => {
  try {
    console.log("STEP 1: creating user");

    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    console.log("STEP 2: user created", user.uid);

    await setDoc(doc(db, "users", user.uid), {
      email: user.email,
      name: email.split("@")[0]
    });

    console.log("STEP 3: saved to Firestore");

    alert("Success");
  } catch (err) {
    console.error("FIRESTORE ERROR:", err);
    alert(err.message);
  }
};

  return (
    <div
      className="modal fade"
      id="loginModal"
      tabIndex="-1"
      aria-hidden="true"
    >
      <div className="modal-dialog">
        <div className="modal-content">

          <div className="modal-header">
            <h5 className="modal-title">Login</h5>
            <button className="btn-close" data-bs-dismiss="modal"></button>
          </div>

          <div className="modal-body">
            <input
              type="email"
              className="form-control mb-3"
              placeholder="Email"
              onChange={e => setEmail(e.target.value)}
            />

            <input
              type="password"
              className="form-control mb-3"
              placeholder="Password"
              onChange={e => setPassword(e.target.value)}
            />
          </div>

          <div className="modal-footer">
            <button className="btn btn-primary" onClick={handleLogin}>
              Login
            </button>

            <button className="btn btn-success" onClick={handleRegister}>
              Register
            </button>

            <button className="btn btn-secondary" data-bs-dismiss="modal">
              Close
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}