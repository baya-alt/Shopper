// === СОЗДАНИЕ КАРТОЧЕК ===
function createProducts2(p) {
  return `
    <div class="product" style="background:${p.color}">
      <div class="save" style="background:${p.saveColor}">Save ${p.discount}</div>
      <img src="${p.img}" alt="${p.name}" class="image2">
      <div class="minibackground">
        <h3>${p.name}</h3>
        <div class="rating">★★★★★ <span>${p.reviews} Reviews</span></div>
        <p class="price">$${p.price}</p>
      </div>
      <button class="add-btn">Add to cart</button>
    </div>
  `;
}

// === ЗАГРУЗКА ТОВАРОВ ПО КАТЕГОРИИ ===
function loadProducts2(category = "earbuds") {
  const productContainer = document.querySelector(".product-list2");
  if (!productContainer) return;
  const filtered = myproducts2.filter(p => p.category === category);
  productContainer.innerHTML = filtered.map(createProducts2).join('');
}

// === ИНИЦИАЛИЗАЦИЯ ===
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".btns2 button");
  const [earbudsBtn, wirelessBtn, wiredBtn] = buttons;

  loadProducts2("earbuds");
  setActiveButton(earbudsBtn);

  earbudsBtn.addEventListener("click", () => {
    loadProducts2("earbuds");
    setActiveButton(earbudsBtn);
  });
  wirelessBtn.addEventListener("click", () => {
    loadProducts2("wireless");
    setActiveButton(wirelessBtn);
  });
  wiredBtn.addEventListener("click", () => {
    loadProducts2("wired");
    setActiveButton(wiredBtn);
  });

  function setActiveButton(active) {
    buttons.forEach(btn => {
      btn.style.background = "none";
      btn.style.color = "#2B2626";
    });
    active.style.background = "#10B981";
    active.style.color = "white";
  }
});

// === ДОБАВЛЕНИЕ В КОРЗИНУ С АНИМАЦИЕЙ ===
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("add-btn")) {
    const card = e.target.closest(".product");
    if (!card) return;

    const name = card.querySelector("h3").textContent;
    const price = Number(card.querySelector(".price").textContent.replace("$", ""));
    const img = card.querySelector("img").src;

    const existing = cart.find(item => item.name === name);
    if (existing) existing.quantity++;
    else cart.unshift({ name, price, img, quantity: 1 });

    saveCart();
    updateCartCount();
    renderCartItems();
    animateAddToCart(card);
  }
});

// === POPUP ДЛЯ myproducts2 ===
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("image2")) {
    const card = e.target.closest(".product");
    const name = card.querySelector("h3").textContent;
    const productData = myproducts2.find(p => p.name === name);
    const popup = document.querySelector(".product-popup");

    popup.querySelector(".popup-image img").src = productData.img;
    popup.querySelector(".popup-title").textContent = productData.name;
    popup.querySelector(".popup-description").textContent = productData.description;
    popup.querySelector(".popup-price").textContent = `$${productData.price}`;
    popup.querySelector(".popup-features").innerHTML = productData.features.map(f => `<li> ${f}</li>`).join('');

    popup.classList.add("active");

    popup.querySelector(".popup-add").onclick = () => {
      const existing = cart.find(item => item.name === productData.name);
      if (existing) existing.quantity++;
      else cart.unshift({ name: productData.name, price: productData.price, img: productData.img, quantity: 1 });
      saveCart();
      updateCartCount();
      renderCartItems();
      animateAddToCart(card);
      popup.classList.remove("active");
    };
  }
});

// === АНИМАЦИЯ ЛЕТЯЩЕЙ КАРТИНКИ ===
function animateAddToCart(card) {
  const img = card.querySelector("img");
  if (!img) return;
  const flyImg = img.cloneNode(true);
  const cartIconImg = document.querySelector(".korzina img");
  if (!cartIconImg) return;

  const imgRect = img.getBoundingClientRect();
  const cartRect = cartIconImg.getBoundingClientRect();

  flyImg.style.position = "fixed";
  flyImg.style.left = imgRect.left + "px";
  flyImg.style.top = imgRect.top + "px";
  flyImg.style.width = imgRect.width + "px";
  flyImg.style.transition = "all 0.9s cubic-bezier(0.42, 0, 0.58, 1)";
  flyImg.style.zIndex = "9999";
  flyImg.style.borderRadius = "12px";
  flyImg.style.opacity = "0.9";

  document.body.appendChild(flyImg);

  setTimeout(() => {
    flyImg.style.left = cartRect.left + "px";
    flyImg.style.top = cartRect.top + "px";
    flyImg.style.width = "40px";
    flyImg.style.opacity = "0.3";
    flyImg.style.transform = "rotate(360deg) scale(0.5)";
  }, 50);

  setTimeout(() => flyImg.remove(), 950);
}
