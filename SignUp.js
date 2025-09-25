import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-auth.js";
import { auth, db } from "./FirebaseConfig.js";
import {
  collection,
  addDoc,
} from "https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js";

const signUpBtn = document.querySelector(".signup-btn");
const loginBtn = document.querySelector(".login-btn");

loginBtn.addEventListener("click", () => {
  window.location.href = "Login.html";
});

signUpBtn.addEventListener("click", async () => {
  const userName = document.getElementById("user-name").value.trim();
  const phone = document.getElementById("phone_number").value.trim();
  const email = document.getElementById("email").value.trim();
  const role = document.getElementById("user-role").value;
  const password = document.getElementById("password").value.trim();

  if (!email || !password) {
    alert("Please enter both email and password.");
    return;
  }

  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    const user = userCredential.user;

    await addDoc(collection(db, "user_database"), {
      uid: user.uid,
      userName: userName,
      phone: phone,
      email: email,
      role: role,
      createdAt: new Date().toISOString(),
    });

    alert("Account created for: " + user.email);
    window.location.href = "Login.html";
  } catch (error) {
    alert("Signup failed: " + error.message);
    console.error(error);
  }
});
