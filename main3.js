function createProducts3(p) {
  return `
    <div class="earbuds2th fade">
      <img src="${p.img}" class="earbuds2thimg1" alt="">
      <img src="${p.imge}" class="earbuds2thimg2" alt="">
    </div>
  `;
}

// Контейнер для наушников
const earbudsContainer = document.querySelector(".earbuds3");
earbudsContainer.innerHTML = createProducts3(productairpods2[0]);

// Кнопки выбора цвета
const colorButtons = document.querySelectorAll(".butbut button");

colorButtons.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    earbudsContainer.classList.add("fade-out");

    // небольшая задержка для плавности
    setTimeout(() => {
      earbudsContainer.innerHTML = createProducts3(productairpods2[index]);
      earbudsContainer.classList.remove("fade-out");
    }, 200);
  });
});