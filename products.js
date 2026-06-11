 import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";
import {
  getFirestore,
  collection,
  getDocs
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyCN9NejO8VXJJ7ZlTIKMLikkaJCZ__hXM4",
    authDomain: "e-commerce-32f23.firebaseapp.com",
    projectId: "e-commerce-32f23",
    storageBucket: "e-commerce-32f23.firebasestorage.app",
    messagingSenderId: "808894599210",
    appId: "1:808894599210:web:5d0a2d11487a3201687353",
    
  };


const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const productsContainer = document.querySelector(".products");
const searchInput = document.getElementById("searchInput");
const clearSearch = document.getElementById("clearSearch");
const fallbackImage = "css/placeholder.svg";
const cartKey = "school-cart";
let allProducts = [];

function getCart() {
  return JSON.parse(localStorage.getItem(cartKey) || "[]");
}

function saveCart(items) {
  localStorage.setItem(cartKey, JSON.stringify(items));
}

function getSafeImageUrl(image) {
  const raw = typeof image === "string" ? image.trim() : "";

  if (!raw) return fallbackImage;

  try {
    const url = new URL(raw);
    if (url.hostname.includes("via.placeholder.com") || url.hostname.includes("placehold.co")) {
      return fallbackImage;
    }
    return raw;
  } catch {
    return raw.startsWith("/") ? raw : fallbackImage;
  }
}

if (!productsContainer) {
  throw new Error("Products container not found on this page.");
}

function renderProducts(filter = "") {
  const query = filter.trim().toLowerCase();
  const filtered = allProducts.filter((product) => {
    const text = `${product.name || ""} ${product.category || ""}`.toLowerCase();
    return text.includes(query);
  });

  productsContainer.innerHTML = "";

  if (!filtered.length) {
    productsContainer.innerHTML = '<p class="empty-state">No products match your search.</p>';
    return;
  }

  filtered.forEach((product) => {
    const imageUrl = getSafeImageUrl(product.image);
    const cartImage = new URL(imageUrl, window.location.href).href;
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <img src="${imageUrl}" alt="${product.name || "Product image"}" onerror="this.onerror=null;this.src='${fallbackImage}';">
      <h3>${product.name || "Unnamed Product"}</h3>
      <p>₹${product.price || 0}</p>
      <button class="add-to-cart-btn" data-name="${product.name || "Unnamed Product"}" data-price="${product.price || 0}" data-image="${cartImage}">Add To Cart</button>
    `;
    productsContainer.appendChild(card);
  });

  document.querySelectorAll(".add-to-cart-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const items = getCart();
      const existing = items.find((item) => item.name === button.dataset.name);

      if (existing) {
        existing.quantity += 1;
      } else {
        items.push({
          name: button.dataset.name,
          price: Number(button.dataset.price) || 0,
          image: new URL(button.dataset.image || fallbackImage, window.location.href).href,
          quantity: 1
        });
      }

      saveCart(items);
      button.textContent = "Added ✓";
      setTimeout(() => {
        button.textContent = "Add To Cart";
      }, 900);
    });
  });
}

async function loadProducts() {
  const snapshot = await getDocs(collection(db, "products"));
  allProducts = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  renderProducts();
}

searchInput?.addEventListener("input", (event) => {
  renderProducts(event.target.value);
});

clearSearch?.addEventListener("click", () => {
  if (searchInput) searchInput.value = "";
  renderProducts();
});

loadProducts();