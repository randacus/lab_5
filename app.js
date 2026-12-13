// app.js — главный модуль: связывает данные, UI и события
import { products } from "./data.js";
import { renderProducts, renderCategories } from "./ui.js";

// DOM-элементы
const productsContainer = document.getElementById("products");
const searchInput       = document.getElementById("search");
const categorySelect    = document.getElementById("category");
const sortSelect        = document.getElementById("sort");

// Инициализация интерфейса
renderCategories(products, categorySelect);
applyFilters();

// Подписка на события
searchInput.addEventListener("input", applyFilters);
categorySelect.addEventListener("change", applyFilters);
sortSelect.addEventListener("change", applyFilters);

/**
 * Главная функция: применяет поиск, фильтр и сортировку,
 * затем рендерит результат.
 */
function applyFilters() {
  const query    = searchInput.value.trim().toLowerCase();
  const category = categorySelect.value;
  const sort     = sortSelect.value;

  // 1. Фильтрация по названию (поиск без учёта регистра)
  let result = products.filter(p => p.name.toLowerCase().includes(query));

  // 2. Фильтрация по категории
  if (category !== "Все") {
    result = result.filter(p => p.category === category);
  }

  // 3. Сортировка по цене
  if (sort === "asc") {
    result.sort((a, b) => a.price - b.price);
  } else if (sort === "desc") {
    result.sort((a, b) => b.price - a.price);
  }

  // 4. Рендер
  renderProducts(result, productsContainer);
}