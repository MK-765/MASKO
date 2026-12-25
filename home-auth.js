
import { auth, db } from "./firebase.js";

import {
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const topActions = document.querySelector(".top-actions");

onAuthStateChanged(auth, async (user) => {

  if (!user) {
    return;
  }

  try {
    const profileRef = doc(db, "users", user.uid);
    const profileSnapshot = await getDoc(profileRef);

    let fullName = user.displayName || "MASKO Member";

    if (profileSnapshot.exists()) {
      fullName =
        profileSnapshot.data().fullName || fullName;
    }

    if (topActions) {
      topActions.replaceChildren();

      const welcome = document.createElement("span");
      welcome.textContent = "Hi, " + fullName;
      welcome.style.fontWeight = "600";

      const logoutButton = document.createElement("button");
      logoutButton.className = "primary-btn";
      logoutButton.textContent = "Log out";

      logoutButton.addEventListener("click", async () => {
        try {
          await signOut(auth);
          window.location.reload();
        } catch (error) {
          alert("Could not log out: " + error.message);
        }
      });

      topActions.append(welcome, logoutButton);
    }

  } catch (error) {
    console.error("Could not load MASKO profile:", error);
  }

});
