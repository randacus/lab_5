// ui.js — функции для работы с DOM

/**
 * Рендерит карточки товаров в контейнер
 * @param {Array} products — массив товаров для отображения
 * @param {HTMLElement} container — DOM-элемент, куда вставлять карточки
 */
export function renderProducts(products, container) {
  container.innerHTML = "";

  if (products.length === 0) {
    showNotFound(container);
    return;
  }

  products.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <h3 class="product-name">${product.name}</h3>
      <p class="product-category">Категория: <span>${product.category}</span></p>
      <p class="product-price">Цена: <strong>${product.price.toLocaleString("ru-RU")} ₽</strong></p>
    `;
    container.appendChild(card);
  });
}

/**
 * Показывает сообщение «Товары не найдены»
 */
export function showNotFound(container) {
  container.innerHTML = `<p class="not-found">Товары не найдены</p>`;
}

/**
 * Заполняет <select> категориями из массива товаров
 * @param {Array} products — исходный массив товаров
 * @param {HTMLElement} select — DOM-элемент <select>
 */
export function renderCategories(products, select) {
  const categories = ["Все", ...new Set(products.map(p => p.category))];
  select.innerHTML = "";
  categories.forEach(cat => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    select.appendChild(option);
  });
}