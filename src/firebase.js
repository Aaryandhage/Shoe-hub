// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBzgJiPljb9GdsTvLYwGY0AKbt1AgZRE-Q",
  authDomain: "shoe-hub-ca7ed.firebaseapp.com",
  projectId: "shoe-hub-ca7ed",
  storageBucket: "shoe-hub-ca7ed.firebasestorage.app",
  messagingSenderId: "1078805827072",
  appId: "1:1078805827072:web:4dae2923b0ff5aa96652e5",
  measurementId: "G-8KDV1WWNWT"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
