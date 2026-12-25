
import { auth, db } from "./firebase.js";

import {
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const profileName = document.getElementById("profileName");
const profileLocation = document.getElementById("profileLocation");
const profileProfession = document.getElementById("profileProfession");
const profileBio = document.getElementById("profileBio");
const skillsList = document.getElementById("skillsList");
const aboutDetails = document.getElementById("aboutDetails");

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    alert("Please sign in to view your profile.");
    window.location.href = "login.html";
    return;
  }

  try {
    const userRef = doc(db, "users", user.uid);
    const userSnapshot = await getDoc(userRef);

    if (!userSnapshot.exists()) {
      profileName.textContent = "Profile not found";
      return;
    }

    const userData = userSnapshot.data();

    profileName.textContent = userData.fullName || "MASKO Member";
    profileLocation.textContent = userData.location || "Location not added";
    profileProfession.textContent = userData.profession || "MASKO Member";
    profileBio.textContent = userData.bio || "Tell people something about yourself.";

    // Display skills
    skillsList.innerHTML = "";

    if (Array.isArray(userData.skills) && userData.skills.length > 0) {
      userData.skills.forEach((skill) => {
        const tag = document.createElement("span");
        tag.className = "skill-tag";
        tag.textContent = skill;
        skillsList.appendChild(tag);
      });
    } else {
      skillsList.textContent = "No skills added yet.";
    }

    // Display personal information
    aboutDetails.textContent =
      `Name: ${userData.fullName || "Not added"} | ` +
      `Email: ${userData.email || user.email || "Not added"} | ` +
      `Phone: ${userData.phone || "Not added"} | ` +
      `Location: ${userData.location || "Not added"}`;

    // Display profile and cover photos when available
    if (userData.profilePhotoUrl) {
      document.getElementById("profilePicture").src = userData.profilePhotoUrl;
    }

    if (userData.coverPhotoUrl) {
      document.getElementById("coverPhoto").style.backgroundImage =
        `url("${userData.coverPhotoUrl}")`;
    }

  } catch (error) {
    console.error("Profile loading error:", error);
    profileName.textContent = "Unable to load profile";
    alert("Could not load your profile. Please try again.");
  }
});

// Profile tabs
document.querySelectorAll(".profile-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".profile-tab").forEach((item) => {
      item.classList.remove("active");
    });

    tab.classList.add("active");

    document.querySelectorAll(".profile-section").forEach((section) => {
      section.hidden = true;
    });

    const selectedSection = document.getElementById(
      tab.dataset.tab + "Section"
    );

    if (selectedSection) {
      selectedSection.hidden = false;
    }
  });
});

// Edit profile button
document.getElementById("editProfileBtn").addEventListener("click", () => {
  alert("Profile editing will be added in the next step.");
});
