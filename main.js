let products = [];
let cart = [];

const productsGrid = document.getElementById("products-grid");
const cartBtn = document.getElementById("cart-btn");
const cartSidebar = document.getElementById("cart-sidebar");
const closeCartBtn = document.getElementById("close-cart");
const cartItemsEl = document.getElementById("cart-items");
const cartCountEl = document.getElementById("cart-count");
const cartTotalEl = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");

// تحميل المنتجات من JSON
fetch("products.json")
  .then(res => res.json())
  .then(data => {
    products = data;
    renderProducts();
  })
  .catch(err => console.error("Error loading products:", err));

function renderProducts() {
  const container = document.getElementById("categories-container");
  container.innerHTML = "";

  // استخراج كل الـ categories بدون تكرار
  const categories = [...new Set(products.map(p => p.category))];

  categories.forEach(cat => {
    // إنشاء قسم لكل category
    const section = document.createElement("section");
    section.className = "category-section";

    section.innerHTML = `
      <h2 class="category-title">${cat.toUpperCase()}</h2>
      <div class="products-grid" id="cat-${cat}"></div>
    `;

    container.appendChild(section);

    // إضافة المنتجات الخاصة بالكاتيجوري
    const grid = section.querySelector(".products-grid");

    products
      .filter(p => p.category === cat)
      .forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
          <img src="${product.image || ""}" class="product-img" />
          <div class="product-title">${product.title}</div>
          <div class="product-prices">
            <span class="product-price">$${product.price}</span>
            <span class="product-old-price">$${product.oldPrice}</span>
            <span class="product-discount">-${product.discount}%</span>
          </div>
          <div class="product-actions">
            <button class="btn-primary" data-id="${product.id}">add to cart</button>
          </div>
        `;

        card.querySelector("button").addEventListener("click", () => {
          addToCart(product.id);
        });

        grid.appendChild(card);
      });
  });
}

function addToCart(id) {
  const item = cart.find(p => p.id === id);
  if (item) {
    item.qty += 1;
  } else {
    const product = products.find(p => p.id === id);
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
}

function removeFromCart(id) {
  cart = cart.filter(p => p.id !== id);
  updateCartUI();
}

function updateCartUI() {
  cartItemsEl.innerHTML = "";
  let total = 0;
  let count = 0;

  cart.forEach(item => {
    total += item.price * item.qty;
    count += item.qty;

    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div class="cart-item-info">
        <img src="${item.image}" class="product-img">
        <div class="cart-item-title">${item.title}</div>
        <div class="cart-item-qty">Qty: ${item.qty} × $${item.price}</div>
      </div>
      <button class="remove-btn">✕</button>
    `;

    row.querySelector(".remove-btn").addEventListener("click", () => {
      removeFromCart(item.id);
    });

    cartItemsEl.appendChild(row);
  });

  document.getElementById("search-btn").addEventListener("click", () => {
  const text = document.getElementById("search-input").value.toLowerCase();

  const filtered = products.filter(p =>
    p.title.toLowerCase().includes(text)
  );

  renderFilteredProducts(filtered);
});

function renderFilteredProducts(list) {
  const container = document.getElementById("categories-container");
  container.innerHTML = "";

  list.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <img src="${product.image}" class="product-img">
      <div class="product-title">${product.title}</div>
      <div class="product-prices">
        <span class="product-price">$${product.price}</span>
      </div>
    `;

    container.appendChild(card);
  });
}

  cartTotalEl.textContent = total.toFixed(2);
  cartCountEl.textContent = count;
}

// فتح/غلق السلة
cartBtn.addEventListener("click", () => {
  cartSidebar.classList.add("open");
});

closeCartBtn.addEventListener("click", () => {
  cartSidebar.classList.remove("open");
});

checkoutBtn.addEventListener("click", () => {
  // حفظ السلة في localStorage
  localStorage.setItem("cart", JSON.stringify(cart));

  // الانتقال لصفحة checkout
  window.location.href = "checkout.html";
});

