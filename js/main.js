/*************************************************
 * HERO ROTATION (HOMEPAGE ONLY)
 *************************************************/
const hero = document.getElementById("hero");
const heroImage = document.getElementById("heroImage");
const heroTitle = document.getElementById("heroTitle");
const heroDesc = document.getElementById("heroDesc");

const slides = [
  {
    class: "citrus",
    image: "assets/images/cans/citrus-pop.png",
    title: "ZERO RUSH",
    desc: "Big flavor. Zero sugar.<br>Mocktails, reimagined."
  },
  {
    class: "berry",
    image: "assets/images/cans/berry-rush.png",
    title: "BERRY RUSH",
    desc: "Juicy. Bold. Unapologetically fruity."
  },
  {
    class: "orange",
    image: "assets/images/cans/blood-orange.png",
    title: "BLOOD ORANGE BREEZE",
    desc: "Deep citrus flavor with a refreshing finish."
  },
  {
    class: "green",
    image: "assets/images/cans/cucumber-lime.png",
    title: "CUCUMBER LIME CHILLI",
    desc: "Fresh. Zesty. With a hint of heat."
  }
];

let currentSlide = 0;

function rotateHero() {
  if (!hero) return;

  heroImage.style.opacity = 0;
  heroTitle.style.opacity = 0;
  heroDesc.style.opacity = 0;

  setTimeout(() => {
    hero.classList.remove("citrus", "berry", "orange", "green");
    hero.classList.add(slides[currentSlide].class);

    heroImage.src = slides[currentSlide].image;
    heroTitle.innerHTML = slides[currentSlide].title;
    heroDesc.innerHTML = slides[currentSlide].desc;

    heroImage.style.opacity = 1;
    heroTitle.style.opacity = 1;
    heroDesc.style.opacity = 1;

    currentSlide = (currentSlide + 1) % slides.length;
  }, 500);
}

// Run rotation only on homepage
if (document.body.classList.contains("home")) {
  setInterval(rotateHero, 4000);
}

/*************************************************
 * CART SYSTEM (SINGLE SOURCE OF TRUTH)
 *************************************************/
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let qty = 1;

// Quantity buttons on flavour page
function changeQty(value) {
  qty += value;
  if (qty < 1) qty = 1;

  const qtyEl = document.getElementById("qty");
  if (qtyEl) qtyEl.innerText = qty;
}

// Add item to cart
function addToCart(flavour, price, image, button) {
  cart.push({
    flavour,
    price,
    image,
    quantity: qty
  });

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();

  if (button) {
    const originalText = button.innerText;
    const originalBg = button.style.background;

    button.innerText = "Added ✓";
    button.style.background = "#2ecc71";

    setTimeout(() => {
      button.innerText = originalText;
      button.style.background = originalBg;
    }, 1200);
  }

  showToast(`${flavour} added to cart`);
}

// Navbar cart count
function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartEl = document.getElementById("cartCount");
  if (cartEl) cartEl.innerText = count;
}

// Toast popup
function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerText = message;

  document.body.appendChild(toast);
  setTimeout(() => toast.classList.add("show"), 100);

  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 300);
  }, 2000);
}

/*************************************************
 * CART PAGE RENDER
 *************************************************/
function renderCart() {
  const cartItemsEl = document.getElementById("cartItems");
  const cartTotalEl = document.getElementById("cartTotal");
  if (!cartItemsEl) return;

  cartItemsEl.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;

    const div = document.createElement("div");
    div.className = "cart-item";

    div.innerHTML = `
      <img src="${item.image}" alt="${item.flavour}">
      <div class="details">
        <h3>${item.flavour}</h3>
        <div class="cart-qty">
          <button onclick="updateCartQty(${index}, -1)">−</button>
          <span>${item.quantity}</span>
          <button onclick="updateCartQty(${index}, 1)">+</button>
        </div>
      </div>
      <div class="price">₹${itemTotal}</div>
    `;

    cartItemsEl.appendChild(div);
  });

  if (cartTotalEl) cartTotalEl.innerText = total;
}

// Quantity update in cart
function updateCartQty(index, change) {
  cart[index].quantity += change;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  renderCart();
}

/*************************************************
 * SUBSCRIBE
 *************************************************/
function subscribeUser(button) {
  const input = document.querySelector(".subscribe input");
  if (!input || !input.value) {
    showToast("Please enter your email");
    return;
  }

  button.innerText = "Subscribed ✓";
  button.style.background = "#2ecc71";
  showToast("Welcome to Zero Rush!");
  input.value = "";
}

/*************************************************
 * PROFILE (DEMO)
 *************************************************/
function logout() {
  alert("Logged out (demo)");
}

/*************************************************
 * INIT
 *************************************************/
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  renderCart();
});
