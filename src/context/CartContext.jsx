import { createContext, useState, useEffect } from "react";
import { auth, db } from "../firebase/config";
import { onAuthStateChanged } from "firebase/auth";
import { collection, addDoc, deleteDoc, doc, updateDoc } from "firebase/firestore";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [userId, setUserId] = useState(null);

  // ✅ Get logged in user
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUserId(user ? user.uid : null);
    });
    return () => unsubscribe();
  }, []);

  // ✅ ADD or INCREMENT
  const addToCart = async (product) => {
    const existing = cartItems.find(item => item.id === product.id);

    if (existing) {
      const newQty = existing.qty + 1;
      setCartItems(prev =>
        prev.map(item =>
          item.id === product.id ? { ...item, qty: newQty } : item
        )
      );
      // update qty in Firestore
      if (userId) {
        await updateDoc(doc(db, "users", userId, "cart", existing.firestoreId), {
          qty: newQty
        });
      }
    } else {
      setCartItems(prev => [...prev, { ...product, qty: 1 }]);
      // save new item to Firestore
      if (userId) {
        await addDoc(collection(db, "users", userId, "cart"), {
          id: product.id,
          name: product.name,
          price: product.price,
          qty: 1
        });
      }
    }
  };

  // ✅ DECREMENT quantity
  const decreaseQty = async (id) => {
    const existing = cartItems.find(item => item.id === id);

    setCartItems(prev =>
      prev
        .map(item => item.id === id ? { ...item, qty: item.qty - 1 } : item)
        .filter(item => item.qty > 0)
    );
    // remove from Firestore if qty reaches 0
    if (userId && existing?.firestoreId && existing.qty - 1 <= 0) {
      await deleteDoc(doc(db, "users", userId, "cart", existing.firestoreId));
    }
  };

  // ✅ REMOVE item completely
  const removeFromCart = async (id) => {
    const existing = cartItems.find(item => item.id === id);
    setCartItems(prev => prev.filter(item => item.id !== id));
    // remove from Firestore
    if (userId && existing?.firestoreId) {
      await deleteDoc(doc(db, "users", userId, "cart", existing.firestoreId));
    }
  };

  // ✅ CLEAR cart
  const clearCart = async () => {
    setCartItems([]);
    // delete all items from Firestore
    if (userId) {
      const deletePromises = cartItems.map(item =>
        deleteDoc(doc(db, "users", userId, "cart", item.firestoreId))
      );
      await Promise.all(deletePromises);
    }
  };

  // ✅ AUTO TOTAL
  useEffect(() => {
    const sum = cartItems.reduce(
      (acc, item) => acc + item.price * item.qty,
      0
    );
    setTotal(sum);
  }, [cartItems]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        total,
        addToCart,
        decreaseQty,
        removeFromCart,
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
};