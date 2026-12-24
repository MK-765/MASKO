
import { auth, db } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  updateProfile
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
  doc,
  setDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const workerForm = document.getElementById("workerForm");
const registerButton = document.getElementById("registerButton");
const formMessage = document.getElementById("formMessage");

workerForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const password = document.getElementById("password").value;
  const profession = document.getElementById("profession").value;
  const location = document.getElementById("location").value.trim();
  const experience = Number(document.getElementById("experience").value);
  const description = document.getElementById("description").value.trim();

  if (!fullName || !email || !phone || !password ||
      !profession || !location || !description) {
    formMessage.textContent = "Please complete all required fields.";
    return;
  }

  registerButton.disabled = true;
  registerButton.textContent = "Creating account...";
  formMessage.textContent = "";

  let user;

  try {
    const result = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    user = result.user;

    await updateProfile(user, {
      displayName: fullName
    });

    await setDoc(doc(db, "workers", user.uid), {
      uid: user.uid,
      fullName: fullName,
      phone: phone,
      profession: profession,
      location: location,
      experience: experience,
      description: description,
      profilePhotoUrl: "",
      portfolioPhotos: [],
      profileStatus: "pending",
      createdAt: serverTimestamp()
    });

    formMessage.style.color = "#39e58c";
    formMessage.textContent =
      "Your MASKO worker account has been created successfully!";

    workerForm.reset();
    registerButton.textContent = "Account created";

  } catch (error) {
    console.error(error);

    if (user) {
      formMessage.style.color = "#ffb86b";
      formMessage.textContent =
        "Your account was created, but your profile could not be saved. Please contact support.";
      registerButton.textContent = "Account created";
    } else {
      formMessage.style.color = "#ff7777";

      if (error.code === "auth/email-already-in-use") {
        formMessage.textContent =
          "This email already has an account. Please use another email or log in.";
      } else if (error.code === "auth/weak-password") {
        formMessage.textContent =
          "Your password must contain at least 6 characters.";
      } else if (error.code === "auth/invalid-email") {
        formMessage.textContent =
          "Please enter a valid email address.";
      } else {
        formMessage.textContent =
          "Registration failed: " + error.message;
      }

      registerButton.disabled = false;
      registerButton.textContent = "Create my worker account";
    }
  }
});
