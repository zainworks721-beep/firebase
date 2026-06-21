
// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-analytics.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, updateEmail, updatePassword, signOut, verifyBeforeUpdateEmail, GoogleAuthProvider, getRedirectResult, signInWithPopup } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore, doc, setDoc, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBYCmQOSLUkdsJP4if8uGkigsC_NhGa3Yo",
  authDomain: "e-commerce-zain.firebaseapp.com",
  projectId: "e-commerce-zain",
  storageBucket: "e-commerce-zain.firebasestorage.app",
  messagingSenderId: "284903856179",
  appId: "1:284903856179:web:82b1040a8c3620ab846b46",
  measurementId: "G-0NQWM242WL"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);




export {
  auth,
  db,
  doc,
  setDoc,
  collection,
  addDoc,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  updateEmail,
  updatePassword,
  signOut,
  verifyBeforeUpdateEmail,
  GoogleAuthProvider,
  getRedirectResult,
  signInWithPopup
};






