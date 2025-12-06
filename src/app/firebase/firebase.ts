import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDNOaoAqBMJL3Rp6XijBAfF4hsYayNiQKM",
  authDomain: "colordle-b728e.firebaseapp.com",
  projectId: "colordle-b728e",
  storageBucket: "colordle-b728e.firebasestorage.app",
  messagingSenderId: "482836352960",
  appId: "1:482836352960:web:57fca00972d25331b94225",
  measurementId: "G-GG9HRX1JV8",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
