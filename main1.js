// === СОЗДАНИЕ КАРТОЧЕК ТОВАРОВ ===
function createProducts(p) {
  return `
    <div class="product" style="background:${p.color}">
      <div class="save" style="background:${p.saveColor}">Save ${p.discount}</div>
      <img src="${p.img}" alt="${p.name}" class="image">
      <div class="minibackground">
        <h3>${p.name}</h3>
        <div class="rating">★★★★★ <span>${p.reviews} Reviews</span></div>
        <p class="price">$${p.price}</p>
      </div>
      <button>Add to cart</button>
    </div>
  `;
}

function loadProducts(category = "headphones") {
  const productContainer = document.querySelector(".product-list");
  if (!productContainer) return;
  const filtered = myproducts.filter(p => p.category === category);
  productContainer.innerHTML = filtered.map(createProducts).join('');
}

// === ИНИЦИАЛИЗАЦИЯ ===
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".btns1 button");
  const topBtn = buttons[0];
  const watchBtn = buttons[1];

  loadProducts("headphones");
  setActiveButton(topBtn);

  topBtn.addEventListener("click", () => {
    loadProducts("headphones");
    setActiveButton(topBtn);
  });

  watchBtn.addEventListener("click", () => {
    loadProducts("watches");
    setActiveButton(watchBtn);
  });

  function setActiveButton(active) {
    buttons.forEach(btn => {
      btn.style.background = "none";
      btn.style.color = "#2B2626";
    });
    active.style.background = "#10B981";
    active.style.color = "white";
  }

  updateCartCount();
});

// === КОРЗИНА ===
const cartIcon = document.querySelector(".korzina");
const cartCountText = document.querySelector(".korzina p");
const cartPopup = document.getElementById("cartPopup");
const closeCart = document.querySelector(".close-cart");
const cartItemsContainer = document.querySelector(".cart-items");
const cartTotal = document.getElementById("cartTotal");
const cartIconImg = document.querySelector(".korzina img");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCount() {
  if (cartCountText) {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountText.textContent = `${totalItems} Items Added`;
  }
}

document.addEventListener("click", (e) => {
  if (e.target.tagName === "BUTTON" && e.target.textContent.includes("Add to cart")) {
    const card = e.target.closest(".product");
    const name = card.querySelector("h3").textContent;
    const price = Number(card.querySelector(".price").textContent.replace("$", ""));
    const img = card.querySelector("img").src;

    const existing = cart.find(item => item.name === name);
    if (existing) {
      existing.quantity++;
    } else {
      cart.unshift({ name, price, img, quantity: 1 }); // добавляем в начало
    }

    saveCart();
    updateCartCount();
    renderCartItems();
    animateAddToCartUniversal(card.querySelector("img")); // 🚀 добавили полёт
  }
});

cartIcon.addEventListener("click", () => {
  renderCartItems();
  cartPopup.classList.add("active");
});

closeCart.addEventListener("click", () => {
  cartPopup.classList.remove("active");
});

window.addEventListener("click", (e) => {
  if (e.target === cartPopup) cartPopup.classList.remove("active");
});

function renderCartItems() {
  cartItemsContainer.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = "<p>Your cart is empty 🛒</p>";
  } else {
    cart.forEach((item, index) => {
      total += item.price * item.quantity;
      const div = document.createElement("div");
      div.classList.add("cart-item");
      div.innerHTML = `
        <img src="${item.img}" alt="${item.name}">
        <div class="cart-info">
          <h4>${item.name}</h4>
          <p>$${item.price} × ${item.quantity} = $${(item.price * item.quantity).toFixed(2)}</p>
          <div class="quantity-controls">
            <button class="decrease" data-index="${index}">−</button>
            <span>${item.quantity}</span>
            <button class="increase" data-index="${index}">+</button>
          </div>
        </div>
        <button class="remove-btn" data-index="${index}">🗑</button>
      `;
      cartItemsContainer.appendChild(div);
    });
  }

  cartTotal.textContent = total.toFixed(2);
  saveCart();
  updateCartCount();

  document.querySelectorAll(".increase").forEach(btn => {
    btn.addEventListener("click", e => {
      const idx = e.target.dataset.index;
      cart[idx].quantity++;
      saveCart();
      renderCartItems();
    });
  });

  document.querySelectorAll(".decrease").forEach(btn => {
    btn.addEventListener("click", e => {
      const idx = e.target.dataset.index;
      cart[idx].quantity--;
      if (cart[idx].quantity <= 0) cart.splice(idx, 1);
      saveCart();
      renderCartItems();
    });
  });

  document.querySelectorAll(".remove-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      const idx = e.target.dataset.index;
      cart.splice(idx, 1);
      saveCart();
      renderCartItems();
    });
  });
}

// === УНИВЕРСАЛЬНАЯ АНИМАЦИЯ ПОЛЁТА В КОРЗИНУ ===
function animateAddToCartUniversal(imgElement) {
  if (!imgElement || !cartIconImg) return;

  const flyImg = imgElement.cloneNode(true);
  const imgRect = imgElement.getBoundingClientRect();
  const cartRect = cartIconImg.getBoundingClientRect();

  flyImg.style.position = "fixed";
  flyImg.style.left = imgRect.left + "px";
  flyImg.style.top = imgRect.top + "px";
  flyImg.style.width = imgRect.width + "px";
  flyImg.style.transition = "all 0.8s ease-in-out";
  flyImg.style.zIndex = "9999";
  flyImg.style.borderRadius = "10px";

  document.body.appendChild(flyImg);

  setTimeout(() => {
    flyImg.style.left = cartRect.left + "px";
    flyImg.style.top = cartRect.top + "px";
    flyImg.style.width = "40px";
    flyImg.style.opacity = "0.3";
  }, 50);

  setTimeout(() => {
    flyImg.remove();
  }, 900);
}

// === POPUP ТОВАРА ===
const popup = document.createElement("div");
popup.classList.add("product-popup");
popup.innerHTML = `
  <div class="popup-content">
    <div class="popup-image">
      <img src="" alt="">
    </div>
    <div class="popup-info">
      <span class="close-popup">&times;</span>
      <h2 class="popup-title"></h2>
      <p class="popup-description"></p>
      <ul class="popup-features"></ul>
      <div class="popup-footer">
        <p class="popup-price"></p>
        <button class="popup-add">Add to cart</button>
      </div>
    </div>
  </div>
`;
document.body.appendChild(popup);

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("image")) {
    const card = e.target.closest(".product");
    const name = card.querySelector("h3").textContent;
    const productData = myproducts.find(p => p.name === name);

    popup.querySelector(".popup-image img").src = productData.img;
    popup.querySelector(".popup-title").textContent = productData.name;
    popup.querySelector(".popup-description").textContent = productData.description;
    popup.querySelector(".popup-price").textContent = `$${productData.price}`;
    popup.querySelector(".popup-features").innerHTML = productData.features
      .map(f => `<li> ${f}</li>`).join('');

    popup.classList.add("active");

    popup.querySelector(".popup-add").onclick = () => {
      const existing = cart.find(item => item.name === productData.name);
      if (existing) existing.quantity++;
      else cart.unshift({ name: productData.name, price: productData.price, img: productData.img, quantity: 1 });
      saveCart();
      updateCartCount();
      renderCartItems();
      animateAddToCartUniversal(card.querySelector("img")); // 🚀 эффект и тут
      popup.classList.remove("active");
    };
  }

  if (e.target.classList.contains("close-popup") || e.target === popup) {
    popup.classList.remove("active");
  }
});

// === ПРОФИЛЬ / АВТОРИЗАЦИЯ ===
const profileBtn = document.querySelector(".profil button");
const profileText = document.querySelector(".profil p");
const authPopup = document.getElementById("authPopup");
const closeAuth = document.querySelector(".close-auth");

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const goSignup = document.getElementById("goSignup");
const goLogin = document.getElementById("goLogin");

let currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;

profileBtn.addEventListener("click", () => {
  if (currentUser) showLogoutMenu();
  else authPopup.classList.add("active");
});

closeAuth.addEventListener("click", () => authPopup.classList.remove("active"));
window.addEventListener("click", (e) => {
  if (e.target === authPopup) authPopup.classList.remove("active");
});

goSignup.addEventListener("click", (e) => {
  e.preventDefault();
  loginForm.style.display = "none";
  signupForm.style.display = "block";
});
goLogin.addEventListener("click", (e) => {
  e.preventDefault();
  signupForm.style.display = "none";
  loginForm.style.display = "block";
});

signupForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const username = signupForm.querySelector("#signupUsername").value.trim();
  const password = signupForm.querySelector("#signupPassword").value.trim();

  const users = JSON.parse(localStorage.getItem("users")) || [];
  if (users.find(u => u.username === username)) {
    alert("Username already exists!");
    return;
  }

  users.push({ username, password });
  localStorage.setItem("users", JSON.stringify(users));
  alert("Registration successful!");
  signupForm.reset();
  signupForm.style.display = "none";
  loginForm.style.display = "block";
});

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const username = loginForm.querySelector("#loginUsername").value.trim();
  const password = loginForm.querySelector("#loginPassword").value.trim();

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const found = users.find(u => u.username === username && u.password === password);

  if (!found) {
    alert("Error!");
    return;
  }

  localStorage.setItem("currentUser", JSON.stringify(found));
  currentUser = found;
  authPopup.classList.remove("active");
  updateProfileUI();
});

function logoutUser() {
  localStorage.removeItem("currentUser");
  currentUser = null;
  updateProfileUI();
  alert("You have logged out!");
}

function showLogoutMenu() {
  const menu = document.createElement("div");
  menu.classList.add("logout-menu");
  menu.innerHTML = `
    <p>Logged in as <strong>${currentUser.username}</strong></p>
    <button id="logoutBtn">Logout</button>
  `;
  document.body.appendChild(menu);

  const rect = profileBtn.getBoundingClientRect();
  menu.style.position = "absolute";
  menu.style.top = rect.bottom + 10 + "px";
  menu.style.left = rect.left + "px";
  menu.style.background = "white";
  menu.style.padding = "10px";
  menu.style.borderRadius = "8px";
  menu.style.boxShadow = "0 2px 8px rgba(0,0,0,0.15)";
  menu.style.zIndex = "10000";

  document.getElementById("logoutBtn").addEventListener("click", () => {
    logoutUser();
    menu.remove();
  });

  window.addEventListener("click", function closeMenu(e) {
    if (!menu.contains(e.target) && !profileBtn.contains(e.target)) {
      menu.remove();
      window.removeEventListener("click", closeMenu);
    }
  });
}

function updateProfileUI() {
  if (currentUser) {
    profileText.textContent = `Hi, ${currentUser.username}`;
  } else {
    profileText.textContent = "Sign in or Sign up";
  }
}

updateProfileUI();
