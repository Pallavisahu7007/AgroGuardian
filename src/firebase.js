import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDx4itBewxXdI2PuO4AUu7Xq6ZVWmAA0jk",
  authDomain: "agroguardian-74559.firebaseapp.com",
  projectId: "agroguardian-74559",
  storageBucket: "agroguardian-74559.firebasestorage.app",
  messagingSenderId: "495519937985",
  appId: "1:495519937985:web:a09f04109744bd4ce3eb40",
  measurementId: "G-M2GPWWGKJF"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();