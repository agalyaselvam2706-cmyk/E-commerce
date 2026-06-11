import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCN9NejO8VXJJ7ZlTIKMLikkaJCZ__hXM4",
  authDomain: "e-commerce-32f23.firebaseapp.com",
  projectId: "e-commerce-32f23",
  storageBucket: "e-commerce-32f23.firebasestorage.app",
  messagingSenderId: "808894599210",
  appId: "1:808894599210:web:5d0a2d11487a3201687353"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const registerBtn = document.getElementById("registerBtn");
const statusEl = document.getElementById("status");

registerBtn.addEventListener("click", async () => {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (!email || !password) {
    statusEl.textContent = "Please enter both email and password.";
    return;
  }

  registerBtn.disabled = true;
  statusEl.textContent = "Creating your account...";

  try {
    await createUserWithEmailAndPassword(auth, email, password);
    localStorage.setItem("school-user", JSON.stringify({ email, name: email.split("@")[0] }));
    statusEl.textContent = "Account created successfully! You can now login.";
    setTimeout(() => {
      window.location.href = "login.html";
    }, 800);
  } catch (error) {
    statusEl.textContent = error.message || "Registration failed. Please try again.";
  } finally {
    registerBtn.disabled = false;
  }
});