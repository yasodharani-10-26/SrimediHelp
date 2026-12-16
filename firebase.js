import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
const firebaseConfig = {
  apiKey: "AIzaSyCskxOEXAX5Rl8dWoBvvoqcJ7EUz3xqwfo",
  authDomain: "srimedihelp.firebaseapp.com",
  projectId: "srimedihelp",
  storageBucket: "srimedihelp.firebasestorage.app",
  messagingSenderId: "109138555572",
  appId: "1:109138555572:web:9e7db92694c47ae5da1de1",
  measurementId: "G-WX9C23TC08"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
