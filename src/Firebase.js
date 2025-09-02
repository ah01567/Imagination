// src/firebase/config.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from 'firebase/storage';
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBqEH0qX8SQc-rUUCWMKRUpt4BMRVEM_MY",
  authDomain: "imagination-edadd.firebaseapp.com",
  projectId: "imagination-edadd",
  storageBucket: "imagination-edadd.firebasestorage.app",
  messagingSenderId: "977966557652",
  appId: "1:977966557652:web:232902de953626e64ace41",
  measurementId: "G-LKLRNP2202"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const storage = getStorage(app);
const analytics = getAnalytics(app);


export { db, storage };
