let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartContainer = document.getElementById("cartItems");
const subtotalEl = document.getElementById("subtotal");
const taxEl = document.getElementById("tax");
const totalEl = document.getElementById("total");

function renderCart() {
  cartContainer.innerHTML = "";

  if (cart.length === 0) {
    cartContainer.innerHTML = "<p>Your cart is empty.</p>";
    subtotalEl.textContent = "₹0";
    taxEl.textContent = "₹0";
    totalEl.textContent = "₹0";
    updateCartCount();
    return;
  }

  let subtotal = 0;

  cart.forEach(item => {
    subtotal += item.price * item.quantity;

    const itemEl = document.createElement("div");
    itemEl.classList.add("cart-item");

    itemEl.innerHTML = `
      <img src="${item.image}" alt="${item.name}" />
      <div style="flex:1; padding:0 10px;">
        <h4>${item.name}</h4>
        <p>Price: ₹${item.price}</p>
        <p>Qty: ${item.quantity}</p>
      </div>
      <button onclick="removeFromCart(${item.id})">❌ Remove</button>
    `;

    cartContainer.appendChild(itemEl);
  });

  let tax = subtotal * 0.05;
  let total = subtotal + tax;

  subtotalEl.textContent = `₹${subtotal}`;
  taxEl.textContent = `₹${tax.toFixed(2)}`;
  totalEl.textContent = `₹${total.toFixed(2)}`;

  updateCartCount();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

function checkout() {
  alert("Proceeding to checkout with " + cart.length + " items!");
}

function updateCartCount() {
  document.getElementById("cart-count").textContent = cart.length;
}

renderCart();
