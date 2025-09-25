import { auth, db } from "./FirebaseConfig.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-auth.js";
import {
  collection,
  getDocs,
} from "https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js";

const signInBtn = document.querySelector(".common-action-btn");
const signupBtn = document.querySelector(".login-btn");

signupBtn.addEventListener("click", () => {
  window.location.href = "SignUp.html";
});

signInBtn.addEventListener("click", async () => {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!email || !password) {
    alert("Please enter both email and password.");
    return;
  }

  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );
    const user = userCredential.user;

    const querySnapshot = await getDocs(collection(db, "user_database"));

    const userDoc = querySnapshot.docs.find(
      (doc) => doc.data().email === user.email
    );

    if (userDoc) {
      const role = userDoc.data().role;
      alert(`✅ Logged in as: ${user.email} | Role: ${role}`);

      if (role === "Project Manager")
        window.location.href = "Project Manager/ProjectManagerDashboard.html";
      else if (role === "Site Engineer")
        window.location.href = "AdminDashboard.html";
      else if (role === "Admin") window.location.href = "AdminDashboard.html";
      else alert("No valid role assigned. Please contact admin.");
    } else {
      alert("No user profile found in Firestore.");
    }
  } catch (error) {
    alert("Login failed: " + error.message);
    console.error(error);
  }
});
