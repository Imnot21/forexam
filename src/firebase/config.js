import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBk6Q5q9WCYiUe8jKxUHCBDTBIlEihHcP0",
  authDomain: "shoppingcart-3ce08.firebaseapp.com",
  projectId: "shoppingcart-3ce08",
  storageBucket: "shoppingcart-3ce08.appspot.com",
  messagingSenderId: "819808846874",
  appId: "1:819808846874:web:f7f9a1bad34b052e9d7da3"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);