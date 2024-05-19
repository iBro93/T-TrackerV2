// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  updateDoc,
  doc,
  deleteDoc,
  setDoc,
  query,
  where,
} from "firebase/firestore";
import {
  getAuth,
  initializeAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
  deleteUser,
} from "firebase/auth";
import "@react-native-firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBXOYB5wGk1J-8-5vtIpcK9VYzboAjA9UQ",
  authDomain: "t-tracker-r-6ef1e.firebaseapp.com",
  projectId: "t-tracker-r-6ef1e",
  storageBucket: "t-tracker-r-6ef1e.appspot.com",
  messagingSenderId: "281204556483",
  appId: "1:281204556483:web:4c0a06cfc9625dd527d876",
  measurementId: "G-WHY292BRFW",
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const db = getFirestore(app);

export {
  auth,
  db,
  app,
  getFirestore,
  collection,
  addDoc,
  getDocs,
  updateDoc,
  doc,
  deleteDoc,
  setDoc,
  query,
  where,
};

// 131278776932-ieaujqu5una90es0n391b26pv6grc6l8.apps.googleusercontent.com
