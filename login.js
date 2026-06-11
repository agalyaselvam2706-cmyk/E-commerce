import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";
 const firebaseConfig = {
    apiKey: "AIzaSyCN9NejO8VXJJ7ZlTIKMLikkaJCZ__hXM4",
    authDomain: "e-commerce-32f23.firebaseapp.com",
    projectId: "e-commerce-32f23",
    storageBucket: "e-commerce-32f23.firebasestorage.app",
    messagingSenderId: "808894599210",
    appId: "1:808894599210:web:5d0a2d11487a3201687353",
    
  };


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const loginBtn = document.getElementById("loginBtn");
const statusEl = document.getElementById("status");

loginBtn.addEventListener("click", async () => {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (!email || !password) {
    statusEl.textContent = "Please enter both email and password.";
    return;
  }

  loginBtn.disabled = true;
  statusEl.textContent = "Signing you in...";

  try {
    await signInWithEmailAndPassword(auth, email, password);
    localStorage.setItem("school-user", JSON.stringify({ email, name: email.split("@")[0] }));
    statusEl.textContent = "Login successful! Redirecting...";
    setTimeout(() => {
      window.location.href = "index.html";
    }, 600);
  } catch (error) {
    statusEl.textContent = error.message || "Login failed. Please try again.";
  } finally {
    loginBtn.disabled = false;
  }
});