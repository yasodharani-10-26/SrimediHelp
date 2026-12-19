
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

import {
  initializeFirestore,
  doc,
  setDoc,
  getDoc,
  deleteDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCskxOEXAX5Rl8dWoBvvoqcJ7EUz3xqwfo",
  authDomain: "srimedihelp.firebaseapp.com",
  projectId: "srimedihelp",
  storageBucket: "srimedihelp.firebasestorage.app",
  messagingSenderId: "109138555572",
  appId: "1:109138555572:web:9e7db92694c47ae5da1de1",
  measurementId: "G-WX9C23TC08"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true
});

export {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  doc,
  setDoc,
  getDoc,
  deleteDoc,
  serverTimestamp
};
