const cartKey = "school-cart";
const cartList = document.getElementById("cartList");
const totalEl = document.getElementById("totalPrice");

function getCart() {
  return JSON.parse(localStorage.getItem(cartKey) || "[]");
}

function saveCart(items) {
  localStorage.setItem(cartKey, JSON.stringify(items));
}

function renderCart() {
  const items = getCart();

  if (!cartList) return;

  if (!items.length) {
    cartList.innerHTML = '<li class="empty">Your cart is empty.</li>';
    totalEl.textContent = "₹0";
    return;
  }

  cartList.innerHTML = items
    .map(
      (item, index) => `
        <li class="cart-item">
          <img src="${item.image || "../../css/placeholder.svg"}" alt="${item.name}" onerror="this.onerror=null;this.src='../../css/placeholder.svg';">
          <div>
            <h3>${item.name}</h3>
            <p>₹${item.price} × ${item.quantity}</p>
          </div>
          <button class="remove-btn" data-index="${index}" type="button">Remove</button>
        </li>
      `
    )
    .join("");

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  totalEl.textContent = `₹${total}`;
}

cartList?.addEventListener("click", (event) => {
  if (!event.target.classList.contains("remove-btn")) return;

  const index = Number(event.target.dataset.index);
  const items = getCart();
  items.splice(index, 1);
  saveCart(items);
  renderCart();
});

renderCart();
