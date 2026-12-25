
import { auth } from "./firebase.js";

import {
  signInWithEmailAndPassword,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// Check whether a user is already logged in
onAuthStateChanged(auth, (user) => {
  if (user) {
    window.location.href = "index.html";
  }
});

// Handle login
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  const button = loginForm.querySelector("button");

  try {
    button.disabled = true;
    button.textContent = "Logging in...";

    await signInWithEmailAndPassword(auth, email, password);

    alert("Welcome back to MASKO!");

    window.location.href = "index.html";

  } catch (error) {
    console.error("Login error:", error);

    alert("Login failed: " + error.message);

    button.disabled = false;
    button.textContent = "Log In";
  }
});
