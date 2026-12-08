(() => {
  "use strict";

  const STORAGE_KEYS = {
    products: "flowershop_products_v1",
    cart: "flowershop_cart_v1",
    favorites: "flowershop_favorites_v1",
    orders: "flowershop_orders_v1",
    theme: "flowershop_theme_v1"
  };

  const CATEGORIES = [
    { name: "Atirgullar", emoji: "🌹" },
    { name: "Liliyalar", emoji: "🪷" },
    { name: "Lola", emoji: "🌷" },
    { name: "Pionlar", emoji: "🌸" },
    { name: "Orxideyalar", emoji: "🌺" },
    { name: "Romashkalar", emoji: "🌼" },
    { name: "Aralash buketlar", emoji: "💐" },
    { name: "Premium buketlar", emoji: "👑" }
  ];

  const IMAGE_POOL = [
    "https://encrypted-tbn2.gstatic.com/licensed-image?q=tbn:ANd9GcStwIdBQwdqVzdQ9CsamwaLYTE_JvH2sXLm8UypsFiMa6P-4TdowCeU_-B21FE76xcX4t-CoPNikofkQyQ",
    "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcRTVi7JmKLPWBf2wR7CeaWVg6gjvzMnU8hnzMyL6RZMg3YzdRWnuz34RoNUey09Ludz2xF8tCwBoUHBiIU",
    "https://www.blacktulipflowers.com/wp-content/uploads/2026/03/pastel-symphony-premium-floral-arrangement_02.jpg",
    "https://theflowerfactory.com.sg/wp-content/uploads/2026/04/ff-20261117-p01-08-peony-gift-on-folded-linen-scaled.png",
    "https://labellefleurdesign.ca/cdn/shop/files/AE2E9195-B0E8-4EBD-98D5-C6976AAF86F8.jpg?v=1787876284",
    "https://mcpremiumflowers.com.tr/assets/images/grand-pastel-bouquet-960.webp",
    "http://orchidya.com/cdn/shop/files/orchidya-london-flower-delivery-luxury-bouquet-summer-raphaelle-1.jpg?v=1781783847&width=2048",
    "http://orchidya.com/cdn/shop/files/orchidya-london-flower-delivery-pink-peony-rose-sakura-02.jpg?v=1779348711&width=2048",
    "https://images.farmgirlflowers.com/image/upload/c_fill,h_630,w_1200/v1/production/mvxkuiyimte6fnj5olub",
    "https://www.sonningflowers.com/wp-content/uploads/2021/08/Luxury-Pastel-Bouquet2.jpg"
  ];

  const FALLBACK_IMAGE =
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"><rect width="800" height="600" fill="#f3eadf"/><circle cx="400" cy="250" r="78" fill="#c89e91"/><circle cx="340" cy="250" r="58" fill="#f0d8cf"/><circle cx="460" cy="250" r="58" fill="#f0d8cf"/><circle cx="400" cy="190" r="58" fill="#eabfc0"/><rect x="390" y="320" width="20" height="150" rx="10" fill="#7c9a78"/><text x="400" y="520" text-anchor="middle" font-family="Arial" font-size="34" fill="#5f5148">FLOWER SHOP</text></svg>`
    );

  function buildInitialProducts() {
    const items = [
      // Atirgullar (6)
      { name: "Qirmizi Baxmal Atirgul", price: 390000, rating: 4.9, stems: 15, tag: "bestseller", desc: "Yorqin qizil atirgullar va nafis yashil barglar uyg‘unligi." },
      { name: "Pastel Pushti Atirgul", price: 340000, rating: 4.8, stems: 15, tag: "bestseller", desc: "Mayin pushti atirgullar bilan bezatilgan romantik buket." },
      { name: "Oq Klara Atirgul", price: 420000, rating: 4.9, stems: 19, tag: "holiday", desc: "Poklik va nafislik ramzi bo‘lgan oq atirgullar guldastasi." },
      { name: "Shaftoli Bog‘ Atirguli", price: 365000, rating: 4.7, stems: 15, tag: "offers", desc: "Issiq shaftoli tusidagi atirgullar va evkalipt shoxchalari." },
      { name: "Krem Simfoniya Atirgul", price: 460000, rating: 4.8, stems: 21, tag: "bestseller", desc: "Krem rangdagi saralangan atirgullar va mato qog‘oz." },
      { name: "Zaytun & Pushti Atirgul", price: 310000, rating: 4.6, stems: 11, tag: "offers", desc: "Yengil va tabiiy ko‘rinishdagi kundalik sovg‘a buketi." },

      // Liliyalar (5)
      { name: "Oq Sharq Liliyasi", price: 380000, rating: 4.8, stems: 9, tag: "holiday", desc: "Yorqin oq liliyalar va mayin xushbo‘y ifor." },
      { name: "Pushti Yulduz Liliya", price: 355000, rating: 4.7, stems: 9, tag: "offers", desc: "Nafis pushti liliyalar bilan tayyorlangan bayramona buket." },
      { name: "Krem Liliya Buketi", price: 410000, rating: 4.9, stems: 11, tag: "bestseller", desc: "Krem rangdagi liliyalar va oq gullar kompozitsiyasi." },
      { name: "Bahor Liliyasi", price: 295000, rating: 4.6, stems: 7, tag: "offers", desc: "Yengil va quvonch baxsh etuvchi liliyalar guldastasi." },
      { name: "Imperator Liliya", price: 520000, rating: 4.9, stems: 15, tag: "holiday", desc: "Katta hajmdagi hashamatli liliyalar buketi." },

      // Lola (5)
      { name: "Bahorgi Lola Buketi", price: 260000, rating: 4.8, stems: 21, tag: "bestseller", desc: "Yangi uzilgan lola gullari bilan to‘la bahoriy kayfiyat." },
      { name: "Pushti Ipak Lola", price: 285000, rating: 4.7, stems: 25, tag: "offers", desc: "Nafis pushti lolalar va atlas lenta bilan bezatilgan." },
      { name: "Oq va Pushti Lola", price: 270000, rating: 4.8, stems: 21, tag: "holiday", desc: "Ikki rangli lolalardan iborat yoqimli sovg‘a." },
      { name: "Quyoshli Lola", price: 245000, rating: 4.6, stems: 19, tag: "offers", desc: "Tabassum ulashuvchi yorqin va quvnoq lola buketi." },
      { name: "Qirollik Lola Buketi", price: 440000, rating: 4.9, stems: 35, tag: "bestseller", desc: "35 dona saralangan loladan tashkil topgan boy buket." },

      // Pionlar (5)
      { name: "Pushti Pion Romansi", price: 590000, rating: 5.0, stems: 15, tag: "bestseller", desc: "Hajmdor va xushbo‘y pushti pionlar bilan nafis buket." },
      { name: "Oq Bulut Pion", price: 640000, rating: 4.9, stems: 17, tag: "holiday", desc: "To‘y va tantanali kunlar uchun oq-pushti pion buketi." },
      { name: "Marjon Pion Buketi", price: 550000, rating: 4.8, stems: 13, tag: "offers", desc: "Nozik marjon tusidagi pionlar va yumshoq o‘ram." },
      { name: "Krem Pion & Atirgul", price: 610000, rating: 4.9, stems: 17, tag: "bestseller", desc: "Pion va atirgullarning uyg‘unlashgan premium ko‘rinishi." },
      { name: "Linen Pion Sovg‘asi", price: 680000, rating: 5.0, stems: 21, tag: "holiday", desc: "Nafis mato o‘ramida 21 dona tanlangan pion guli." },

      // Orxideyalar (5)
      { name: "Oq Orxideya Nafisligi", price: 540000, rating: 4.9, stems: 2, tag: "bestseller", desc: "Uzoq vaqt xona ko‘rkini beruvchi oq orxideya." },
      { name: "Pushti Orxideya Gulzori", price: 575000, rating: 4.8, stems: 2, tag: "holiday", desc: "Nafis pushti gulli orxideya kompozitsiyasi." },
      { name: "Binafsha Orxideya", price: 595000, rating: 4.9, stems: 2, tag: "offers", desc: "Zamonaviy interyer va muhim sovg‘alar uchun orxideya." },
      { name: "Krem Orxideya & Pion", price: 720000, rating: 5.0, stems: 12, tag: "holiday", desc: "Eksklyuziv orxideya va gullar uyg‘unligi." },
      { name: "Zen Orxideya Buketi", price: 495000, rating: 4.7, stems: 6, tag: "offers", desc: "Xotirjamlik va didli sovg‘a uchun tanlov." },

      // Romashkalar (5)
      { name: "Quyoshli Romashka", price: 185000, rating: 4.7, stems: 25, tag: "offers", desc: "Samimiy va iliq kayfiyat bag‘ishlovchi romashka buketi." },
      { name: "Dala Romashka & Ko‘kat", price: 210000, rating: 4.8, stems: 29, tag: "bestseller", desc: "Tabiiy ko‘katlar bilan boyitilgan dala romashkalari." },
      { name: "Pastel Romashka", price: 225000, rating: 4.7, stems: 25, tag: "holiday", desc: "Yumshoq pastel rangdagi romashkalar guldastasi." },
      { name: "Kichik Quvonch Romashka", price: 155000, rating: 4.6, stems: 19, tag: "offers", desc: "Kundalik e’tibor va minnatdorchilik uchun ixcham buket." },
      { name: "Oq Romashka Savati", price: 290000, rating: 4.8, stems: 35, tag: "bestseller", desc: "Chiroyli idishda joylashtirilgan romashkalar." },

      // Aralash buketlar (5)
      { name: "Pastel Simfoniya", price: 470000, rating: 4.9, stems: 23, tag: "bestseller", desc: "Atirgul, liliya va mavsumiy gullardan iborat uyg‘un buket." },
      { name: "Yozgi Bog‘ Shabada", price: 395000, rating: 4.8, stems: 21, tag: "offers", desc: "Rang-barang va yengil kayfiyatli aralash kompozitsiya." },
      { name: "Lavanda & Pushti Bog‘", price: 435000, rating: 4.8, stems: 19, tag: "holiday", desc: "Lavanda, atirgul va nozik gullar bilan mualliflik buketi." },
      { name: "Shaftoli & Krem Uyghunligi", price: 455000, rating: 4.9, stems: 21, tag: "bestseller", desc: "Issiq ranglarning nafis muvozanatida yig‘ilgan buket." },
      { name: "Bayramona Aralash Buket", price: 490000, rating: 4.8, stems: 25, tag: "holiday", desc: "Tug‘ilgan kun va bayramlar uchun boy aralash buket." },

      // Premium buketlar (4)
      { name: "Grand Pastel Buketi", price: 980000, rating: 5.0, stems: 35, tag: "bestseller", desc: "Eng saralangan gullardan tayyorlangan katta premium buket." },
      { name: "Imperiya Pion & Atirgul", price: 1150000, rating: 5.0, stems: 39, tag: "holiday", desc: "Alohida e’tibor va hashamat uchun maxsus buket." },
      { name: "Qirollik Buketi Deluxe", price: 1320000, rating: 5.0, stems: 45, tag: "bestseller", desc: "Katta hajmli, nafis o‘ram va lenta bilan bezatilgan buket." },
      { name: "VIP Bayram Kompozitsiyasi", price: 1450000, rating: 5.0, stems: 51, tag: "holiday", desc: "Eng muhim lahzalar uchun yaratilgan eksklyuziv sovg‘a." }
    ];

    const categoryPlan = [
      ...Array(6).fill("Atirgullar"),
      ...Array(5).fill("Liliyalar"),
      ...Array(5).fill("Lola"),
      ...Array(5).fill("Pionlar"),
      ...Array(5).fill("Orxideyalar"),
      ...Array(5).fill("Romashkalar"),
      ...Array(5).fill("Aralash buketlar"),
      ...Array(4).fill("Premium buketlar")
    ];

    return items.map((item, idx) => ({
      id: `fl-${idx + 1}`,
      name: item.name,
      category: categoryPlan[idx],
      price: item.price,
      rating: item.rating,
      stems: item.stems,
      tag: item.tag,
      image: IMAGE_POOL[idx % IMAGE_POOL.length],
      composition: `${item.stems} dona ${categoryPlan[idx].toLowerCase()} + dekorativ ko‘katlar + premium o‘ram`,
      deliveryInfo: "60 daqiqa ichida ehtiyotkor yetkazib beriladi (500 000 so‘mdan tekin).",
      description: item.desc
    }));
  }

  // Safe LocalStorage helpers
  function loadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota issues
    }
  }

  function formatPrice(amount) {
    return `${Number(amount || 0).toLocaleString("ru-RU").replace(/,/g, " ")} so‘m`;
  }

  // State
  let products = loadStorage(STORAGE_KEYS.products, null);
  if (!Array.isArray(products) || products.length < 40) {
    products = buildInitialProducts();
    saveStorage(STORAGE_KEYS.products, products);
  }

  let cart = loadStorage(STORAGE_KEYS.cart, []);
  let favorites = loadStorage(STORAGE_KEYS.favorites, ["fl-1", "fl-17"]);
  let orders = loadStorage(STORAGE_KEYS.orders, []);
  let isAdminLoggedIn = false;
  let activeCuratedTab = "bestsellers";
  let modalProductId = null;
  let modalQty = 1;

  // DOM references
  const navbar = document.getElementById("navbar");
  const navLinks = document.getElementById("navLinks");
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const searchDrawer = document.getElementById("searchDrawer");
  const openSearchBtn = document.getElementById("openSearchBtn");
  const closeSearchBtn = document.getElementById("closeSearchBtn");
  const quickSearchInput = document.getElementById("quickSearchInput");
  const applyQuickSearchBtn = document.getElementById("applyQuickSearchBtn");
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const themeIcon = document.getElementById("themeIcon");
  const toastEl = document.getElementById("toast");

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2600);
  }

  function attachFallbackImages(root = document) {
    root.querySelectorAll("img").forEach((img) => {
      if (img.dataset.fallbackBound) return;
      img.dataset.fallbackBound = "true";
      img.addEventListener("error", () => {
        if (img.dataset.fallbackApplied) return;
        img.dataset.fallbackApplied = "true";
        img.src = FALLBACK_IMAGE;
      });
    });
  }

  // Theme management
  function initTheme() {
    const saved = loadStorage(STORAGE_KEYS.theme, "light");
    applyTheme(saved);
  }

  function applyTheme(theme) {
    const next = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    themeIcon.textContent = next === "dark" ? "☀️" : "🌙";
    saveStorage(STORAGE_KEYS.theme, next);
  }

  themeToggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });

  // Navbar sticky, active link & mobile drawer
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 12);
    updateActiveNavLink();
  });

  function updateActiveNavLink() {
    const sections = document.querySelectorAll("main section[id]");
    const scrollPos = window.scrollY + 120;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute("id");
      const link = document.querySelector(`.nav-link[href="#${id}"]`);
      if (link) {
        link.classList.toggle("active", scrollPos >= top && scrollPos < top + height);
      }
    });
  }

  hamburgerBtn.addEventListener("click", () => {
    const expanded = hamburgerBtn.getAttribute("aria-expanded") === "true";
    hamburgerBtn.setAttribute("aria-expanded", String(!expanded));
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      hamburgerBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Quick search drawer
  openSearchBtn.addEventListener("click", () => {
    searchDrawer.classList.toggle("open");
    if (searchDrawer.classList.contains("open")) {
      quickSearchInput.focus();
    }
  });

  closeSearchBtn.addEventListener("click", () => {
    searchDrawer.classList.remove("open");
  });

  function runQuickSearch() {
    const query = quickSearchInput.value.trim();
    const catalogSearch = document.getElementById("catalogSearch");
    catalogSearch.value = query;
    renderFilteredCatalog();
    searchDrawer.classList.remove("open");
    document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
  }

  applyQuickSearchBtn.addEventListener("click", runQuickSearch);
  quickSearchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      runQuickSearch();
    }
  });

  // Categories & Curated Sections
  const categoryGrid = document.getElementById("categoryGrid");
  const categoryFilter = document.getElementById("categoryFilter");
  const admProdCategory = document.getElementById("admProdCategory");

  function renderCategories() {
    categoryGrid.innerHTML = CATEGORIES.map((cat) => {
      const count = products.filter((p) => p.category === cat.name).length;
      return `
        <button type="button" class="category-card" data-cat="${cat.name}">
          <span class="category-emoji">${cat.emoji}</span>
          <span class="category-name">${cat.name}</span>
          <span class="category-count">${count} ta gul / buket</span>
        </button>
      `;
    }).join("");

    categoryFilter.innerHTML =
      `<option value="all">Barcha kategoriyalar (${products.length})</option>` +
      CATEGORIES.map((cat) => `<option value="${cat.name}">${cat.name}</option>`).join("");

    admProdCategory.innerHTML = CATEGORIES.map(
      (cat) => `<option value="${cat.name}">${cat.name}</option>`
    ).join("");

    categoryGrid.querySelectorAll(".category-card").forEach((card) => {
      card.addEventListener("click", () => {
        const chosen = card.dataset.cat;
        categoryFilter.value = chosen;
        renderFilteredCatalog();
        document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  const curatedGrid = document.getElementById("curatedGrid");

  function renderCurated() {
    let list = [];
    if (activeCuratedTab === "bestsellers") {
      list = products.filter((p) => p.tag === "bestseller").slice(0, 4);
    } else if (activeCuratedTab === "offers") {
      list = products.filter((p) => p.tag === "offers").slice(0, 4);
    } else {
      list = products.filter((p) => p.tag === "holiday").slice(0, 4);
    }
    if (list.length < 4) {
      list = products.slice(0, 4);
    }
    curatedGrid.innerHTML = list.map(createProductCardHTML).join("");
    bindProductCardEvents(curatedGrid);
    attachFallbackImages(curatedGrid);
  }

  document.querySelectorAll(".curated-tabs .tab-btn[data-curated]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".curated-tabs .tab-btn[data-curated]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCuratedTab = btn.dataset.curated;
      renderCurated();
    });
  });

  // Product Card HTML & Events
  function createProductCardHTML(product) {
    const isFav = favorites.includes(product.id);
    return `
      <article class="product-card" data-id="${product.id}">
        <div class="product-img-box" data-action="details" data-id="${product.id}">
          <img src="${product.image}" alt="${product.name}" loading="lazy" />
          <button
            type="button"
            class="fav-toggle-btn ${isFav ? "active" : ""}"
            data-action="fav"
            data-id="${product.id}"
            title="Sevimlilarga qo‘shish"
            aria-label="${product.name}ni sevimlilarga qo‘shish"
          >${isFav ? "♥" : "♡"}</button>
        </div>
        <div class="product-body">
          <div class="product-top-meta">
            <span>${product.category}</span>
            <span>${product.stems} dona</span>
          </div>
          <h3 class="product-title" data-action="details" data-id="${product.id}">${product.name}</h3>
          <p class="product-desc">${product.description}</p>
          <div class="product-price-line">
            <span class="product-price">${formatPrice(product.price)}</span>
            <span class="product-rating">★ ${Number(product.rating).toFixed(1)}</span>
          </div>
          <div class="product-actions">
            <button type="button" class="btn btn-primary btn-sm" data-action="add" data-id="${product.id}">Savatga</button>
            <button type="button" class="btn btn-outline btn-sm" data-action="details" data-id="${product.id}">Batafsil</button>
          </div>
        </div>
      </article>
    `;
  }

  function bindProductCardEvents(container) {
    container.querySelectorAll("[data-action]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = el.dataset.id;
        const action = el.dataset.action;
        if (action === "add") {
          addToCart(id, 1);
        } else if (action === "fav") {
          toggleFavorite(id);
        } else if (action === "details") {
          openProductModal(id);
        }
      });
    });
  }

  // Catalog Search, Filter & Sort
  const catalogSearch = document.getElementById("catalogSearch");
  const sortFilter = document.getElementById("sortFilter");
  const maxPriceRange = document.getElementById("maxPriceRange");
  const maxPriceLabel = document.getElementById("maxPriceLabel");
  const resetFiltersBtn = document.getElementById("resetFiltersBtn");
  const productsGrid = document.getElementById("productsGrid");
  const catalogCountText = document.getElementById("catalogCountText");

  function getFilteredProducts() {
    const q = catalogSearch.value.trim().toLowerCase();
    const cat = categoryFilter.value;
    const maxPrice = Number(maxPriceRange.value);
    const sort = sortFilter.value;

    let list = products.filter((p) => {
      const matchName = !q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
      const matchCat = cat === "all" || p.category === cat;
      const matchPrice = p.price <= maxPrice;
      return matchName && matchCat && matchPrice;
    });

    if (sort === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }

    return list;
  }

  function renderFilteredCatalog() {
    maxPriceLabel.textContent = formatPrice(maxPriceRange.value);
    const filtered = getFilteredProducts();
    catalogCountText.textContent = `${filtered.length} ta mahsulot topildi (jami ${products.length} ta)`;

    if (!filtered.length) {
      productsGrid.innerHTML = `
        <div class="empty-state full-span card-surface">
          <span class="empty-icon">🌷</span>
          <h3>Mos gul topilmadi</h3>
          <p class="muted">Qidiruv so‘zi yoki narx/kategoriya filtrini o‘zgartirib ko‘ring.</p>
          <button type="button" class="btn btn-primary btn-sm" id="emptyResetBtn">Filtrlarni tiklash</button>
        </div>
      `;
      const emptyResetBtn = document.getElementById("emptyResetBtn");
      if (emptyResetBtn) emptyResetBtn.addEventListener("click", resetFilters);
      return;
    }

    productsGrid.innerHTML = filtered.map(createProductCardHTML).join("");
    bindProductCardEvents(productsGrid);
    attachFallbackImages(productsGrid);
  }

  function resetFilters() {
    catalogSearch.value = "";
    categoryFilter.value = "all";
    sortFilter.value = "popular";
    maxPriceRange.value = "1500000";
    renderFilteredCatalog();
  }

  catalogSearch.addEventListener("input", renderFilteredCatalog);
  categoryFilter.addEventListener("change", renderFilteredCatalog);
  sortFilter.addEventListener("change", renderFilteredCatalog);
  maxPriceRange.addEventListener("input", renderFilteredCatalog);
  resetFiltersBtn.addEventListener("click", resetFilters);

  // Custom Bouquet Builder
  const bouquetFlowerType = document.getElementById("bouquetFlowerType");
  const bouquetCount = document.getElementById("bouquetCount");
  const bouquetCountLabel = document.getElementById("bouquetCountLabel");
  const bouquetColor = document.getElementById("bouquetColor");
  const bouquetWrap = document.getElementById("bouquetWrap");
  const bouquetRibbon = document.getElementById("bouquetRibbon");
  const bouquetNote = document.getElementById("bouquetNote");
  const customBouquetPrice = document.getElementById("customBouquetPrice");
  const customBouquetForm = document.getElementById("customBouquetForm");

  function calculateCustomBouquetTotal() {
    const stemPrice = Number(bouquetFlowerType.selectedOptions[0].dataset.price || 0);
    const count = Number(bouquetCount.value || 1);
    const wrapPrice = Number(bouquetWrap.selectedOptions[0].dataset.price || 0);
    const ribbonPrice = Number(bouquetRibbon.selectedOptions[0].dataset.price || 0);
    return stemPrice * count + wrapPrice + ribbonPrice;
  }

  function updateCustomBouquetPreview() {
    const count = Number(bouquetCount.value);
    const flower = bouquetFlowerType.value;
    const color = bouquetColor.value;
    const wrap = bouquetWrap.value;
    const ribbon = bouquetRibbon.value;
    const note = bouquetNote.value.trim();
    const total = calculateCustomBouquetTotal();

    bouquetCountLabel.textContent = `${count} dona`;
    customBouquetPrice.textContent = formatPrice(total);

    document.getElementById("previewTitle").textContent = `${count} dona ${flower} buketi`;
    document.getElementById("previewColorBadge").textContent = color;
    document.getElementById("previewColorText").textContent = color;
    document.getElementById("previewWrapText").textContent = wrap;
    document.getElementById("previewRibbonText").textContent = ribbon;
    document.getElementById("previewNoteBox").textContent = note
      ? `“${note}”`
      : "“Tabriknoma matni shu yerda ko‘rinadi.”";
  }

  [bouquetFlowerType, bouquetCount, bouquetColor, bouquetWrap, bouquetRibbon, bouquetNote].forEach((el) => {
    el.addEventListener("input", updateCustomBouquetPreview);
    el.addEventListener("change", updateCustomBouquetPreview);
  });

  customBouquetForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const count = Number(bouquetCount.value);
    const flower = bouquetFlowerType.value;
    const color = bouquetColor.value;
    const wrap = bouquetWrap.value;
    const ribbon = bouquetRibbon.value;
    const note = bouquetNote.value.trim();
    const total = calculateCustomBouquetTotal();

    const customItem = {
      id: `custom-${Date.now()}`,
      name: `Maxsus buket: ${count} ${flower} (${color})`,
      category: "Maxsus buket",
      price: total,
      image: IMAGE_POOL[2],
      meta: `${wrap}, ${ribbon}${note ? ` · Tabrik: "${note}"` : ""}`,
      isCustom: true
    };

    const existing = cart.find((item) => item.name === customItem.name && item.meta === customItem.meta);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...customItem, qty: 1 });
    }

    saveCart();
    updateBadges();
    renderCartDrawer();
    renderCheckoutSummary();
    showToast("Maxsus buketingiz savatga qo‘shildi!");
  });

  // Product Details Modal
  const productModal = document.getElementById("productModal");
  const closeProductModal = document.getElementById("closeProductModal");
  const modalQtyMinus = document.getElementById("modalQtyMinus");
  const modalQtyPlus = document.getElementById("modalQtyPlus");
  const modalQtyValue = document.getElementById("modalQtyValue");
  const modalAddToCartBtn = document.getElementById("modalAddToCartBtn");

  function openProductModal(productId) {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    modalProductId = product.id;
    modalQty = 1;
    modalQtyValue.textContent = "1";

    const modalImg = document.getElementById("modalImg");
    modalImg.src = product.image;
    modalImg.alt = product.name;
    document.getElementById("modalCategory").textContent = product.category;
    document.getElementById("modalTitle").textContent = product.name;
    document.getElementById("modalPrice").textContent = formatPrice(product.price);
    document.getElementById("modalRating").textContent = `★ ${Number(product.rating).toFixed(1)}`;
    document.getElementById("modalDescription").textContent = product.description;
    document.getElementById("modalComposition").textContent = product.composition;
    document.getElementById("modalStemCount").textContent = `${product.stems} dona`;
    document.getElementById("modalDeliveryInfo").textContent = product.deliveryInfo;

    productModal.classList.remove("hidden");
  }

  closeProductModal.addEventListener("click", () => productModal.classList.add("hidden"));
  productModal.addEventListener("click", (e) => {
    if (e.target === productModal) productModal.classList.add("hidden");
  });

  modalQtyMinus.addEventListener("click", () => {
    if (modalQty > 1) {
      modalQty -= 1;
      modalQtyValue.textContent = String(modalQty);
    }
  });

  modalQtyPlus.addEventListener("click", () => {
    if (modalQty < 50) {
      modalQty += 1;
      modalQtyValue.textContent = String(modalQty);
    }
  });

  modalAddToCartBtn.addEventListener("click", () => {
    if (!modalProductId) return;
    addToCart(modalProductId, modalQty);
    productModal.classList.add("hidden");
  });

  // Favorites
  const favoritesModal = document.getElementById("favoritesModal");
  const openFavoritesBtn = document.getElementById("openFavoritesBtn");
  const closeFavoritesModal = document.getElementById("closeFavoritesModal");
  const favoritesListContainer = document.getElementById("favoritesListContainer");
  const favoritesCountEl = document.getElementById("favoritesCount");

  function toggleFavorite(productId) {
    const idx = favorites.indexOf(productId);
    if (idx >= 0) {
      favorites.splice(idx, 1);
      showToast("Sevimlilardan o‘chirildi");
    } else {
      favorites.push(productId);
      showToast("Sevimlilarga qo‘shildi ♥");
    }
    saveStorage(STORAGE_KEYS.favorites, favorites);
    updateBadges();
    renderFilteredCatalog();
    renderCurated();
    renderFavoritesModal();
  }

  function renderFavoritesModal() {
    const favProducts = products.filter((p) => favorites.includes(p.id));
    if (!favProducts.length) {
      favoritesListContainer.innerHTML = `
        <div class="empty-state">
          <span class="empty-icon">♡</span>
          <h4>Sevimlilar ro‘yxati bo‘sh</h4>
          <p class="muted">Yoqtirgan gullaringizdagi yurakcha belgisini bosing.</p>
        </div>
      `;
      return;
    }

    favoritesListContainer.innerHTML = favProducts.map((p) => `
      <div class="fav-item">
        <img src="${p.image}" alt="${p.name}" />
        <div class="grow">
          <strong>${p.name}</strong>
          <div class="muted" style="font-size:0.85rem;">${formatPrice(p.price)}</div>
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-fav-add="${p.id}">Savatga</button>
        <button type="button" class="icon-btn" data-fav-remove="${p.id}" aria-label="O‘chirish">✕</button>
      </div>
    `).join("");

    attachFallbackImages(favoritesListContainer);

    favoritesListContainer.querySelectorAll("[data-fav-add]").forEach((btn) => {
      btn.addEventListener("click", () => {
        addToCart(btn.dataset.favAdd, 1);
      });
    });

    favoritesListContainer.querySelectorAll("[data-fav-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleFavorite(btn.dataset.favRemove);
      });
    });
  }

  openFavoritesBtn.addEventListener("click", () => {
    renderFavoritesModal();
    favoritesModal.classList.remove("hidden");
  });

  closeFavoritesModal.addEventListener("click", () => favoritesModal.classList.add("hidden"));
  favoritesModal.addEventListener("click", (e) => {
    if (e.target === favoritesModal) favoritesModal.classList.add("hidden");
  });

  // Shopping Cart
  const cartDrawer = document.getElementById("cartDrawer");
  const openCartBtn = document.getElementById("openCartBtn");
  const closeCartBtn = document.getElementById("closeCartBtn");
  const cartItemsContainer = document.getElementById("cartItemsContainer");
  const cartSubtotalEl = document.getElementById("cartSubtotal");
  const cartCountEl = document.getElementById("cartCount");
  const goToCheckoutBtn = document.getElementById("goToCheckoutBtn");

  function saveCart() {
    saveStorage(STORAGE_KEYS.cart, cart);
  }

  function addToCart(productId, qty = 1) {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        category: product.category,
        price: product.price,
        image: product.image,
        qty
      });
    }

    saveCart();
    updateBadges(true);
    renderCartDrawer();
    renderCheckoutSummary();
    showToast(`${product.name} savatga qo‘shildi`);
  }

  function updateCartQty(itemId, delta) {
    const item = cart.find((i) => i.id === itemId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      cart = cart.filter((i) => i.id !== itemId);
    }
    saveCart();
    updateBadges();
    renderCartDrawer();
    renderCheckoutSummary();
  }

  function removeCartItem(itemId) {
    cart = cart.filter((i) => i.id !== itemId);
    saveCart();
    updateBadges();
    renderCartDrawer();
    renderCheckoutSummary();
  }

  function getCartSubtotal() {
    return cart.reduce((sum, item) => sum + Number(item.price) * Number(item.qty), 0);
  }

  function updateBadges(bumpCart = false) {
    const totalQty = cart.reduce((sum, item) => sum + Number(item.qty), 0);
    cartCountEl.textContent = String(totalQty);
    favoritesCountEl.textContent = String(favorites.length);

    if (bumpCart) {
      cartCountEl.classList.remove("bump");
      void cartCountEl.offsetWidth;
      cartCountEl.classList.add("bump");
    }
  }

  function renderCartDrawer() {
    if (!cart.length) {
      cartItemsContainer.innerHTML = `
        <div class="empty-state">
          <span class="empty-icon">🛍️</span>
          <h4>Savatingiz hozircha bo‘sh</h4>
          <p class="muted">Nafis gullar yoki o‘zingiz yaratgan buketni savatga qo‘shing.</p>
          <a href="#catalog" class="btn btn-primary btn-sm" id="emptyCartShopBtn">Gullarni ko‘rish</a>
        </div>
      `;
      const shopBtn = document.getElementById("emptyCartShopBtn");
      if (shopBtn) {
        shopBtn.addEventListener("click", () => cartDrawer.classList.add("hidden"));
      }
      cartSubtotalEl.textContent = formatPrice(0);
      return;
    }

    cartItemsContainer.innerHTML = cart.map((item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" />
        <div>
          <strong style="font-size:0.94rem;">${item.name}</strong>
          ${item.meta ? `<div class="muted" style="font-size:0.76rem;">${item.meta}</div>` : ""}
          <div style="color:var(--accent-green);font-weight:700;font-size:0.88rem;margin-top:3px;">
            ${formatPrice(item.price * item.qty)}
          </div>
          <div class="qty-control" style="margin-top:6px;">
            <button type="button" data-cart-dec="${item.id}" aria-label="Kamaytirish">−</button>
            <span>${item.qty}</span>
            <button type="button" data-cart-inc="${item.id}" aria-label="Oshirish">+</button>
          </div>
        </div>
        <button type="button" class="icon-btn" data-cart-del="${item.id}" aria-label="O‘chirish">✕</button>
      </div>
    `).join("");

    attachFallbackImages(cartItemsContainer);
    cartSubtotalEl.textContent = formatPrice(getCartSubtotal());

    cartItemsContainer.querySelectorAll("[data-cart-dec]").forEach((b) =>
      b.addEventListener("click", () => updateCartQty(b.dataset.cartDec, -1))
    );
    cartItemsContainer.querySelectorAll("[data-cart-inc]").forEach((b) =>
      b.addEventListener("click", () => updateCartQty(b.dataset.cartInc, 1))
    );
    cartItemsContainer.querySelectorAll("[data-cart-del]").forEach((b) =>
      b.addEventListener("click", () => removeCartItem(b.dataset.cartDel))
    );
  }

  openCartBtn.addEventListener("click", () => {
    renderCartDrawer();
    cartDrawer.classList.remove("hidden");
  });

  closeCartBtn.addEventListener("click", () => cartDrawer.classList.add("hidden"));
  cartDrawer.addEventListener("click", (e) => {
    if (e.target === cartDrawer) cartDrawer.classList.add("hidden");
  });

  goToCheckoutBtn.addEventListener("click", () => {
    cartDrawer.classList.add("hidden");
    document.getElementById("checkout").scrollIntoView({ behavior: "smooth" });
  });

  // Delivery Calculator
  const deliveryZoneSelect = document.getElementById("deliveryZoneSelect");
  const deliveryFeeDisplay = document.getElementById("deliveryFeeDisplay");
  const deliveryAddressInput = document.getElementById("deliveryAddressInput");
  const deliveryDateCalc = document.getElementById("deliveryDateCalc");
  const deliveryTimeCalc = document.getElementById("deliveryTimeCalc");
  const applyDeliveryToCheckoutBtn = document.getElementById("applyDeliveryToCheckoutBtn");

  function getComputedDeliveryFee() {
    const subtotal = getCartSubtotal();
    const baseFee = Number(deliveryZoneSelect.value || 25000);
    if (subtotal >= 500000) return 0;
    return baseFee;
  }

  function updateDeliveryCalculator() {
    const fee = getComputedDeliveryFee();
    deliveryFeeDisplay.textContent = fee === 0 ? "BEPUL (500 000 so‘mdan oshdi)" : formatPrice(fee);
    renderCheckoutSummary();
  }

  deliveryZoneSelect.addEventListener("change", updateDeliveryCalculator);

  applyDeliveryToCheckoutBtn.addEventListener("click", () => {
    if (deliveryAddressInput.value.trim()) {
      document.getElementById("customerAddress").value = deliveryAddressInput.value.trim();
    }
    if (deliveryDateCalc.value) {
      document.getElementById("checkoutDate").value = deliveryDateCalc.value;
    }
    document.getElementById("checkoutTime").value = deliveryTimeCalc.value;
    document.getElementById("checkout").scrollIntoView({ behavior: "smooth" });
  });

  // Checkout Form & Summary
  const checkoutForm = document.getElementById("checkoutForm");
  const checkoutItemsList = document.getElementById("checkoutItemsList");
  const summarySubtotal = document.getElementById("summarySubtotal");
  const summaryDelivery = document.getElementById("summaryDelivery");
  const summaryTotal = document.getElementById("summaryTotal");
  const checkoutError = document.getElementById("checkoutError");
  const orderSuccessBanner = document.getElementById("orderSuccessBanner");

  function renderCheckoutSummary() {
    if (!cart.length) {
      checkoutItemsList.innerHTML = `<p class="muted">Savat bo‘sh. Avval mahsulot yoki maxsus buket qo‘shing.</p>`;
    } else {
      checkoutItemsList.innerHTML = cart.map((item) => `
        <div class="summary-item-row">
          <span>${item.name} × ${item.qty}</span>
          <strong>${formatPrice(item.price * item.qty)}</strong>
        </div>
      `).join("");
    }

    const subtotal = getCartSubtotal();
    const deliveryFee = cart.length ? getComputedDeliveryFee() : 0;
    const total = subtotal + deliveryFee;

    summarySubtotal.textContent = formatPrice(subtotal);
    summaryDelivery.textContent = deliveryFee === 0 && cart.length ? "Bepul" : formatPrice(deliveryFee);
    summaryTotal.textContent = formatPrice(total);
  }

  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    checkoutError.textContent = "";
    orderSuccessBanner.classList.add("hidden");

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const address = document.getElementById("customerAddress").value.trim();
    const date = document.getElementById("checkoutDate").value;
    const time = document.getElementById("checkoutTime").value;
    const orderType = document.getElementById("orderType").value;
    const paymentMethod = document.getElementById("paymentMethod").value;
    const notes = document.getElementById("orderNotes").value.trim();

    if (!cart.length) {
      checkoutError.textContent = "Buyurtma berish uchun savatda kamida bitta mahsulot bo‘lishi kerak.";
      return;
    }
    if (name.length < 3) {
      checkoutError.textContent = "Iltimos, ism va familiyani to‘liq kiriting.";
      return;
    }
    if (phone.replace(/\D/g, "").length < 9) {
      checkoutError.textContent = "Iltimos, to‘g‘ri telefon raqamini kiriting.";
      return;
    }
    if (address.length < 5) {
      checkoutError.textContent = "Iltimos, yetkazib berish manzilini kiriting.";
      return;
    }
    if (!date) {
      checkoutError.textContent = "Iltimos, yetkazib berish sanasini tanlang.";
      return;
    }

    const subtotal = getCartSubtotal();
    const deliveryFee = getComputedDeliveryFee();
    const total = subtotal + deliveryFee;

    const newOrder = {
      id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toLocaleString("uz-UZ"),
      customer: name,
      phone,
      address,
      date,
      time,
      orderType,
      paymentMethod,
      notes,
      items: cart.map((i) => ({ name: i.name, qty: i.qty, price: i.price })),
      total,
      status: "Yangi"
    };

    orders.unshift(newOrder);
    saveStorage(STORAGE_KEYS.orders, orders);

    cart = [];
    saveCart();
    updateBadges();
    renderCartDrawer();
    renderCheckoutSummary();
    checkoutForm.reset();

    orderSuccessBanner.innerHTML = `
      <strong>Buyurtmangiz qabul qilindi! (#${newOrder.id})</strong><br/>
      Mijoz: ${newOrder.customer} · Jami: <strong>${formatPrice(newOrder.total)}</strong> · To‘lov: ${newOrder.paymentMethod}.<br/>
      Ma’lumotlar brauzeringiz LocalStorage xotirasida saqlandi.
    `;
    orderSuccessBanner.classList.remove("hidden");
    showToast(`Buyurtma #${newOrder.id} rasmiylashtirildi!`);
    if (isAdminLoggedIn) renderAdminOrders();
  });

  // FAQ, Contact & Newsletter
  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
  });

  document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("contactStatus").textContent = "Xabaringiz qabul qilindi. Tez orada bog‘lanamiz!";
    e.target.reset();
  });

  document.getElementById("newsletterForm").addEventListener("submit", (e) => {
    e.preventDefault();
    showToast("Yangiliklar va maxsus takliflarga obuna bo‘ldingiz!");
    e.target.reset();
  });

  // Demo Admin Panel
  const adminModal = document.getElementById("adminModal");
  const openAdminBtn = document.getElementById("openAdminBtn");
  const closeAdminModal = document.getElementById("closeAdminModal");
  const adminLoginForm = document.getElementById("adminLoginForm");
  const adminLoginError = document.getElementById("adminLoginError");
  const adminLoginView = document.getElementById("adminLoginView");
  const adminDashboardView = document.getElementById("adminDashboardView");
  const adminLogoutBtn = document.getElementById("adminLogoutBtn");
  const adminProductForm = document.getElementById("adminProductForm");
  const cancelEditProductBtn = document.getElementById("cancelEditProductBtn");
  const adminProductsTableBody = document.getElementById("adminProductsTableBody");
  const adminOrdersTableBody = document.getElementById("adminOrdersTableBody");

  openAdminBtn.addEventListener("click", () => {
    adminModal.classList.remove("hidden");
    syncAdminView();
  });

  closeAdminModal.addEventListener("click", () => adminModal.classList.add("hidden"));
  adminModal.addEventListener("click", (e) => {
    if (e.target === adminModal) adminModal.classList.add("hidden");
  });

  function syncAdminView() {
    if (isAdminLoggedIn) {
      adminLoginView.classList.add("hidden");
      adminDashboardView.classList.remove("hidden");
      renderAdminProducts();
      renderAdminOrders();
    } else {
      adminLoginView.classList.remove("hidden");
      adminDashboardView.classList.add("hidden");
    }
  }

  adminLoginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const u = document.getElementById("adminUsername").value.trim();
    const p = document.getElementById("adminPassword").value.trim();
    if (u === "admin" && p === "admin123") {
      isAdminLoggedIn = true;
      adminLoginError.textContent = "";
      adminLoginForm.reset();
      syncAdminView();
      showToast("Admin panelga xush kelibsiz!");
    } else {
      adminLoginError.textContent = "Login yoki parol noto‘g‘ri (admin / admin123).";
    }
  });

  adminLogoutBtn.addEventListener("click", () => {
    isAdminLoggedIn = false;
    syncAdminView();
  });

  document.querySelectorAll("[data-admin-tab]").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      document.querySelectorAll("[data-admin-tab]").forEach((b) => b.classList.remove("active"));
      tabBtn.classList.add("active");
      const target = tabBtn.dataset.adminTab;
      document.getElementById("adminProductsTab").classList.toggle("hidden", target !== "products");
      document.getElementById("adminOrdersTab").classList.toggle("hidden", target !== "orders");
    });
  });

  function resetAdminProductForm() {
    document.getElementById("editProductId").value = "";
    document.getElementById("adminFormTitle").textContent = "Yangi mahsulot qo‘shish";
    adminProductForm.reset();
    document.getElementById("admProdStems").value = "15";
  }

  cancelEditProductBtn.addEventListener("click", resetAdminProductForm);

  adminProductForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const editId = document.getElementById("editProductId").value;
    const name = document.getElementById("admProdName").value.trim();
    const category = document.getElementById("admProdCategory").value;
    const price = Number(document.getElementById("admProdPrice").value);
    const stems = Number(document.getElementById("admProdStems").value);
    const image = document.getElementById("admProdImage").value.trim() || FALLBACK_IMAGE;
    const composition = document.getElementById("admProdComposition").value.trim();
    const description = document.getElementById("admProdDesc").value.trim();

    if (editId) {
      const idx = products.findIndex((p) => p.id === editId);
      if (idx >= 0) {
        products[idx] = { ...products[idx], name, category, price, stems, image, composition, description };
        showToast("Mahsulot yangilandi");
      }
    } else {
      products.unshift({
        id: `fl-${Date.now()}`,
        name,
        category,
        price,
        stems,
        rating: 4.9,
        tag: "bestseller",
        image,
        composition,
        deliveryInfo: "60 daqiqa ichida yetkazib beriladi.",
        description
      });
      showToast("Yangi mahsulot qo‘shildi");
    }

    saveStorage(STORAGE_KEYS.products, products);
    resetAdminProductForm();
    renderCategories();
    renderFilteredCatalog();
    renderCurated();
    renderAdminProducts();
  });

  function renderAdminProducts() {
    adminProductsTableBody.innerHTML = products.map((p) => `
      <tr>
        <td><strong>${p.name}</strong></td>
        <td>${p.category}</td>
        <td>${formatPrice(p.price)}</td>
        <td>
          <button type="button" class="btn btn-outline btn-sm" data-adm-edit="${p.id}">Tahrirlash</button>
          <button type="button" class="btn btn-outline btn-sm" data-adm-del="${p.id}">O‘chirish</button>
        </td>
      </tr>
    `).join("");

    adminProductsTableBody.querySelectorAll("[data-adm-edit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = products.find((item) => item.id === btn.dataset.admEdit);
        if (!p) return;
        document.getElementById("editProductId").value = p.id;
        document.getElementById("adminFormTitle").textContent = "Mahsulotni tahrirlash";
        document.getElementById("admProdName").value = p.name;
        document.getElementById("admProdCategory").value = p.category;
        document.getElementById("admProdPrice").value = p.price;
        document.getElementById("admProdStems").value = p.stems;
        document.getElementById("admProdImage").value = p.image;
        document.getElementById("admProdComposition").value = p.composition;
        document.getElementById("admProdDesc").value = p.description;
      });
    });

    adminProductsTableBody.querySelectorAll("[data-adm-del]").forEach((btn) => {
      btn.addEventListener("click", () => {
        products = products.filter((item) => item.id !== btn.dataset.admDel);
        saveStorage(STORAGE_KEYS.products, products);
        renderCategories();
        renderFilteredCatalog();
        renderCurated();
        renderAdminProducts();
        showToast("Mahsulot o‘chirildi");
      });
    });
  }

  function renderAdminOrders() {
    if (!orders.length) {
      adminOrdersTableBody.innerHTML = `<tr><td colspan="5" class="muted">Hali buyurtmalar yo‘q.</td></tr>`;
      return;
    }

    const statuses = ["Yangi", "Tayyorlanmoqda", "Yetkazilmoqda", "Yakunlandi"];
    adminOrdersTableBody.innerHTML = orders.map((ord) => `
      <tr>
        <td>#${ord.id}</td>
        <td>${ord.customer}</td>
        <td>${ord.phone}</td>
        <td>${formatPrice(ord.total)}</td>
        <td>
          <select class="select" data-order-status="${ord.id}" style="min-width:155px;padding:6px 10px;">
            ${statuses.map((st) => `<option value="${st}" ${ord.status === st ? "selected" : ""}>${st}</option>`).join("")}
          </select>
        </td>
      </tr>
    `).join("");

    adminOrdersTableBody.querySelectorAll("[data-order-status]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const order = orders.find((o) => o.id === sel.dataset.orderStatus);
        if (order) {
          order.status = sel.value;
          saveStorage(STORAGE_KEYS.orders, orders);
          showToast(`Buyurtma #${order.id} holati: ${order.status}`);
        }
      });
    });
  }

  // Scroll Reveal Observer
  function initScrollReveal() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  }

  // Default dates & Year
  function initDates() {
    const today = new Date().toISOString().split("T")[0];
    if (deliveryDateCalc) deliveryDateCalc.value = today;
    const checkoutDate = document.getElementById("checkoutDate");
    if (checkoutDate) checkoutDate.value = today;
    const yearSpan = document.getElementById("yearSpan");
    if (yearSpan) yearSpan.textContent = String(Math.max(2026, new Date().getFullYear()));
  }

  // Escape key closes open overlays
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      productModal.classList.add("hidden");
      cartDrawer.classList.add("hidden");
      favoritesModal.classList.add("hidden");
      adminModal.classList.add("hidden");
      searchDrawer.classList.remove("open");
    }
  });

  // Boot
  initTheme();
  initDates();
  renderCategories();
  renderCurated();
  renderFilteredCatalog();
  updateCustomBouquetPreview();
  updateBadges();
  renderCartDrawer();
  updateDeliveryCalculator();
  renderCheckoutSummary();
  attachFallbackImages(document);
  initScrollReveal();
})();