
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyB68IEYj4bMXOcTvniBA42fjVOyEgyS490",
  authDomain: "masko-marketplace.firebaseapp.com",
  projectId: "masko-marketplace",
  storageBucket: "masko-marketplace.firebasestorage.app",
  messagingSenderId: "792561315673",
  appId: "1:792561315673:web:65e1fc1971b3d5a8d2a648",
  measurementId: "G-WL4BRWRTQY"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
