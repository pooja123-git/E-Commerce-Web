// ✅ Load products from localStorage
function loadFromLocalStorage() {
  let saved = JSON.parse(localStorage.getItem("products"));
  if (saved && saved.length > 0) {
    return saved;
  }

  // Default products if no saved data
 const defaultProducts = [
  { image: "images/im1.avif", product_name: "Suit Set", price: 1200 },
  { image: "images/im2.avif", product_name: "Suit Set", price: 1500 },
  { image: "images/im3.avif", product_name: "Suit Set", price: 1800 },
  { image: "images/im4.avif", product_name: "Suit Set", price: 2000 }
];

  localStorage.setItem("products", JSON.stringify(defaultProducts));
  return defaultProducts;
}

// ✅ Always load from localStorage
async function loadProducts() {
  return loadFromLocalStorage();
}

// ✅ Save products to localStorage
function saveProducts(products) {
  localStorage.setItem("products", JSON.stringify(products));
}

// ✅ Render products on homepage
async function renderProducts() {
  const grid = document.getElementById("product-grid");
  grid.innerHTML = ""; // clear old

  let productList = await loadProducts();
  cart = JSON.parse(localStorage.getItem("cart")) || []; // refresh cart

  productList.forEach(product => {
    const inCart = cart.some(item => item.id === product.id);

    const card = document.createElement("div");
    card.classList.add("product-card");
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <div id="btn-${product.id}">
        ${
          inCart
            ? `<button onclick="removeFromCartOnly(${product.id})" class="remove-btn">Remove from Cart</button>`
            : `<button onclick="addToCart(${product.id})" class="add-btn">Add to Cart</button>`
        }
      </div>
    `;
    grid.appendChild(card);
  });
}

// ✅ Cart logic
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ✅ Add to cart
async function addToCart(productId) {
  const exists = cart.some(item => item.id === productId);
  if (exists) {
    alert("Item already in cart!");
    return;
  }

  let productList = await loadProducts();
  const selectedProduct = productList.find(item => item.id === productId);

  if (!selectedProduct) {
    alert("Product not found.");
    return;
  }

  const product = { ...selectedProduct, quantity: 1 };
  cart.push(product);

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();

  // 🔄 Change button to "Remove from Cart"
  document.getElementById(`btn-${productId}`).innerHTML =
    `<button onclick="removeFromCartOnly(${productId})" class="remove-btn">Remove from Cart</button>`;

  alert("Added to cart!");
}

// ✅ Remove only from cart
function removeFromCartOnly(productId) {
  cart = cart.filter(item => item.id !== productId);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();

  // 🔄 Change button back to "Add to Cart"
  document.getElementById(`btn-${productId}`).innerHTML =
    `<button onclick="addToCart(${productId})" class="add-btn">Add to Cart</button>`;

  alert("Product removed from cart!");
}

// ✅ Update cart count in navbar
function updateCartCount() {
  const cartCountEl = document.getElementById("cart-count");
  if (cartCountEl) {
    cartCountEl.textContent = cart.length;
  }
}

// ✅ Redirect to cart page
function goToCartPage() {
  window.location.href = "cart.html";
}

// ✅ Init
renderProducts();
updateCartCount();
