import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBs45XSXry1-fsnZtsV7zvuQWu2SqdXFpY",
  authDomain: "tienda-de-libros-disa.firebaseapp.com",
  projectId: "tienda-de-libros-disa",
  storageBucket: "tienda-de-libros-disa.firebasestorage.app",
  messagingSenderId: "173199858227",
  appId: "1:173199858227:web:6c3b50faf9bb67d47d6146"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);


