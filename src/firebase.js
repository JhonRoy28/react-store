// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAayrxOmpiOdpoA8vT7N_z8foP6Te5M-ao",
  authDomain: "kwatro-ostore.firebaseapp.com",
  projectId: "kwatro-ostore",
  storageBucket: "kwatro-ostore.firebasestorage.app",
  messagingSenderId: "214993896474",
  appId: "1:214993896474:web:cca828d1a920cc7fcc3da3"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
