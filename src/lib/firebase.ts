import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration              
const firebaseConfig = {
  apiKey: "AIzaSyDZk7Hub5yqfvwhNZiFI8YhSZXRescEnO8",
  authDomain: "umar-khayam-messenger.firebaseapp.com",
  databaseURL: "https://umar-khayam-messenger-default-rtdb.firebaseio.com",
  projectId: "umar-khayam-messenger",
  storageBucket: "umar-khayam-messenger.firebasestorage.app",
  messagingSenderId: "794878523928",
  appId: "1:794878523928:web:7a83bf0d4ea9c047dda16d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
