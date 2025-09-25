// FirebaseConfig.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyC1RNg4jiXD-TVJq4UgJfJlJjyu8WxwE6w",
  authDomain: "construction-management-505a3.firebaseapp.com",
  projectId: "construction-management-505a3",
  storageBucket: "construction-management-505a3.appspot.com", // corrected ".app" → ".com"
  messagingSenderId: "617276805227",
  appId: "1:617276805227:web:31e5722d240e88510c612e",
  measurementId: "G-4Y82PGF5X9",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export auth & db
export const auth = getAuth(app);
export const db = getFirestore(app);
