// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDihQPvSySJQEoQPrCIWW0aarxtNVOtyyc",
  authDomain: "kkkjjjj-83164.firebaseapp.com",
  databaseURL: "https://kkkjjjj-83164-default-rtdb.firebaseio.com",
  projectId: "kkkjjjj-83164",
  storageBucket: "kkkjjjj-83164.firebasestorage.app",
  messagingSenderId: "10732229942",
  appId: "1:10732229942:web:e8f3526cb8113eee480f97",
  measurementId: "G-ZR1BXNDHRP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };