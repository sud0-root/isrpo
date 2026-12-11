var products = [
  { id: 1, title: 'JavaScript для начинающих', price: 1200, description: 'Учебник по основам JS', category: 'Книги' },
  { id: 2, title: 'Сборник задач по алгоритмам', price: 1850, description: 'Массивы, сортировка и графы', category: 'Книги' },
  { id: 3, title: 'Руководство по HTML и CSS', price: 980, description: 'Справочник по вёрстке', category: 'Книги' },
  { id: 4, title: 'Мышь Logitech', price: 1650, description: 'Проводная, USB', category: 'Электроника' },
  { id: 5, title: 'Монитор 24 дюйма', price: 15900, description: 'Full HD, IPS', category: 'Электроника' },
  { id: 6, title: 'Наушники с микрофоном', price: 3400, description: 'Кабель 2 м', category: 'Электроника' },
  { id: 7, title: 'Настольная лампа', price: 1450, description: 'Светодиодная, на прищепке', category: 'Дом' },
  { id: 8, title: 'Чайник электрический', price: 2300, description: 'Объём 1.7 л', category: 'Дом' },
  { id: 9, title: 'Термос 1 л', price: 1100, description: 'Металлический корпус', category: 'Дом' }
];

var activeCategory = 'Все';

function getCategorySvgMarkup(category) {
  if (category === 'Книги') {
    return '<svg viewBox="0 0 48 48"><rect x="10" y="6" width="28" height="36" rx="3" fill="#1e3a5f"/><rect x="14" y="6" width="4" height="36" fill="#162c48"/><rect x="22" y="14" width="12" height="3" fill="#ffffff"/><rect x="22" y="21" width="10" height="3" fill="#e5e7eb"/></svg>';
  }
  if (category === 'Электроника') {
    return '<svg viewBox="0 0 48 48"><rect x="6" y="10" width="36" height="22" rx="3" fill="#1e3a5f"/><rect x="10" y="14" width="28" height="14" fill="#ffffff"/><rect x="18" y="34" width="12" height="3" fill="#162c48"/><rect x="14" y="37" width="20" height="3" rx="1" fill="#6b7280"/></svg>';
  }
  return '<svg viewBox="0 0 48 48"><polygon points="24,8 6,22 42,22" fill="#1e3a5f"/><rect x="12" y="22" width="24" height="18" fill="#162c48"/><rect x="20" y="28" width="8" height="12" fill="#ffffff"/></svg>';
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatPrice(price) {
  return Number(price).toLocaleString('ru-RU') + ' руб.';
}

function getFilteredProducts() {
  if (activeCategory === 'Все') {
    return products;
  }
  return products.filter(function (item) {
    return item.category === activeCategory;
  });
}

// 1. String templates (шаблонные строки + innerHTML)
function renderWithStringTemplates(items) {
  var container = document.getElementById('grid-string');
  var html = items.map(function (item) {
    return `
      <article class="product-card card-animate">
        <div class="product-thumb">${getCategorySvgMarkup(item.category)}</div>
        <div class="product-category">${escapeHtml(item.category)}</div>
        <h3 class="product-title">${escapeHtml(item.title)}</h3>
        <p class="product-desc">${escapeHtml(item.description)}</p>
        <div class="product-price">${escapeHtml(formatPrice(item.price))}</div>
      </article>
    `;
  }).join('');
  container.innerHTML = html;
}

// 2. Template elements (<template> + content.cloneNode)
function renderWithTemplateElement(items) {
  var container = document.getElementById('grid-template');
  var tpl = document.getElementById('product-template');
  container.innerHTML = '';

  items.forEach(function (item) {
    var fragment = tpl.content.cloneNode(true);
    fragment.querySelector('.product-thumb').innerHTML = getCategorySvgMarkup(item.category);
    fragment.querySelector('.product-category').textContent = item.category;
    fragment.querySelector('.product-title').textContent = item.title;
    fragment.querySelector('.product-desc').textContent = item.description;
    fragment.querySelector('.product-price').textContent = formatPrice(item.price);
    container.appendChild(fragment);
  });
}

// 3. DocumentFragment (document.createElement + пакетная вставка)
function renderWithDocumentFragment(items) {
  var container = document.getElementById('grid-fragment');
  container.innerHTML = '';
  var fragment = document.createDocumentFragment();

  items.forEach(function (item) {
    var card = document.createElement('article');
    card.className = 'product-card card-animate';

    var thumb = document.createElement('div');
    thumb.className = 'product-thumb';
    thumb.innerHTML = getCategorySvgMarkup(item.category);

    var categoryEl = document.createElement('div');
    categoryEl.className = 'product-category';
    categoryEl.textContent = item.category;

    var titleEl = document.createElement('h3');
    titleEl.className = 'product-title';
    titleEl.textContent = item.title;

    var descEl = document.createElement('p');
    descEl.className = 'product-desc';
    descEl.textContent = item.description;

    var priceEl = document.createElement('div');
    priceEl.className = 'product-price';
    priceEl.textContent = formatPrice(item.price);

    card.appendChild(thumb);
    card.appendChild(categoryEl);
    card.appendChild(titleEl);
    card.appendChild(descEl);
    card.appendChild(priceEl);

    fragment.appendChild(card);
  });

  container.appendChild(fragment);
}

// 4. Клонирование существующего DOM-элемента (cloneNode)
function renderWithPrototypeClone(items) {
  var container = document.getElementById('grid-clone');
  var prototypeCard = document.getElementById('prototype-card');
  container.innerHTML = '';

  items.forEach(function (item) {
    var clone = prototypeCard.cloneNode(true);
    clone.removeAttribute('id');
    clone.querySelector('.product-thumb').innerHTML = getCategorySvgMarkup(item.category);
    clone.querySelector('.product-category').textContent = item.category;
    clone.querySelector('.product-title').textContent = item.title;
    clone.querySelector('.product-desc').textContent = item.description;
    clone.querySelector('.product-price').textContent = formatPrice(item.price);
    container.appendChild(clone);
  });
}

function renderAllBlocks() {
  var filtered = getFilteredProducts();
  renderWithStringTemplates(filtered);
  renderWithTemplateElement(filtered);
  renderWithDocumentFragment(filtered);
  renderWithPrototypeClone(filtered);
}

document.querySelectorAll('.filter-btn').forEach(function (btn) {
  btn.addEventListener('click', function () {
    activeCategory = btn.getAttribute('data-category');
    document.querySelectorAll('.filter-btn').forEach(function (item) {
      var isCurrent = item === btn;
      item.classList.toggle('active', isCurrent);
      item.classList.toggle('btn-secondary', !isCurrent);
    });
    renderAllBlocks();
  });
});

document.getElementById('add-product-form').addEventListener('submit', function (event) {
  event.preventDefault();
  var title = document.getElementById('prod-title').value.trim();
  var rawPrice = document.getElementById('prod-price').value.trim();
  var price = Number(rawPrice);
  var category = document.getElementById('prod-category').value;
  var description = document.getElementById('prod-desc').value.trim();
  var errorBox = document.getElementById('form-error');

  if (!title || rawPrice === '' || isNaN(price) || price <= 0 || !description) {
    errorBox.textContent = 'Заполните название, положительную цену и описание товара.';
    return;
  }

  errorBox.textContent = '';
  products.push({
    id: Date.now(),
    title: title,
    price: price,
    description: description,
    category: category
  });

  event.target.reset();
  renderAllBlocks();
});

renderAllBlocks();
