let selectedAirpod = null;

document.addEventListener("DOMContentLoaded", () => {
  const airpodContainer = document.querySelector(".airpods3th");
  const airpodImages = airpodContainer.querySelectorAll("img");
  const addBtn = document.querySelector(".btmn1");
  const viewBtn = document.querySelector(".btmn2");
  const cartIconImg = document.querySelector(".korzina img");

  // === Клик по картинке AirPods ===
  airpodImages.forEach((img, index) => {
    img.addEventListener("click", () => {
      selectedAirpod = productairpods[index];
      highlightSelectedAirpod(img);
    });
  });

  // === Подсветка выбранной картинки ===
  function highlightSelectedAirpod(selectedImg) {
    airpodImages.forEach(i => i.classList.remove("active-airpod"));
    selectedImg.classList.add("active-airpod");
  }

  // === Добавление в корзину ===
  addBtn.addEventListener("click", () => {
    if (!selectedAirpod) {
      alert("Пожалуйста, выбери модель AirPods 👇");
      return;
    }

    addToCart(selectedAirpod);
    animateAddToCartAirpods();
  });

  // === Кнопка “View more” — popup ===
  viewBtn.addEventListener("click", () => {
    if (!selectedAirpod) {
      alert("Сначала выбери модель AirPods 👇");
      return;
    }

    const popup = document.querySelector(".product-popup");
    if (!popup) return;

    // Заполняем popup контентом
    popup.querySelector(".popup-image img").src = selectedAirpod.img;
    popup.querySelector(".popup-title").textContent = selectedAirpod.name;
    popup.querySelector(".popup-description").textContent = selectedAirpod.description;
    popup.querySelector(".popup-price").textContent = `$${selectedAirpod.price}`;
    popup.querySelector(".popup-features").innerHTML = selectedAirpod.features
      .map(f => `<li> ${f}</li>`)
      .join('');
    popup.classList.add("active");

    // Кнопка "Add to cart" внутри popup
    const popupAddBtn = popup.querySelector(".popup-add");
    popupAddBtn.onclick = () => {
      addToCart(selectedAirpod);
      animateAddToCartAirpods();
      popup.classList.remove("active");
    };
  });

  // === Эффект полёта картинки в корзину ===
  function animateAddToCartAirpods() {
    const activeImg = document.querySelector(".airpods3th img.active-airpod");
    if (!activeImg) return;

    const flyImg = activeImg.cloneNode(true);
    const imgRect = activeImg.getBoundingClientRect();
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
});

// === Добавление товара в корзину (в начало списка)
function addToCart(product) {
  const existing = cart.find(item => item.name === product.name);
  if (existing) {
    existing.quantity++;
  } else {
    cart.unshift({ // 👈 добавляем в начало
      name: product.name,
      price: product.price,
      img: product.img,
      quantity: 1
    });
  }
  saveCart();
  updateCartCount();
  renderCartItems();
}
