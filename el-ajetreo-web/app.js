/*

  2) Los precios no se han inventado: aparecen como "Consultar" hasta que los añadas.
*/
const WHATSAPP_NUMBER = "5351546654";

const CURRENCY = "CUP"; // cambia por tu moneda

const PRICES = {
  "cafe-colao::0": 150,   // 4 oz
  "cafe-colao::1": 250,   // 8 oz // bandeja completa según descripción
};

function formatPrice(amount) {
  return `${amount.toLocaleString("es")} ${CURRENCY}`;
}

function getTotal(items) {
  let total = 0, missing = 0;
  items.forEach((item) => {
    const price = PRICES[item.key];
    if (price == null) missing += 1;
    else total += price * item.quantity;
  });
  return { total, missing };
}

const products = [
  {
    id: "cafe-colao", name: "Café colao tradicional", category: "bebidas", categoryName: "Bebidas",
    description: "Café fuerte y aromático, preparado al estilo de casa.", emoji: "☕", art: "#ead7ae", tag: "CLÁSICO",
    options: ["4 oz", "8 oz"]
  },
  {
    id: "cafe-leche", name: "Café con leche / cortadito", category: "bebidas", categoryName: "Bebidas",
    description: "Café concentrado con leche. Elige tu formato favorito.", emoji: "🥛", art: "#e9dfd0",
    options: ["Cortadito · 6 oz", "Café con leche · 10 oz"]
  },
  {
    id: "cold-brew", name: "Concentrado Cold Brew", category: "bebidas", categoryName: "Bebidas",
    description: "Café macerado en frío, listo para servir o mezclar.", emoji: "🧋", art: "#d8d0c3", tag: "POR ENCARGO",
    options: ["Pomo · 500 ml", "Pomo · 1 litro"]
  },
  {
    id: "jugo-natural", name: "Jugo natural de estación", category: "bebidas", categoryName: "Bebidas",
    description: "Frutas de temporada. Consulta los sabores disponibles.", emoji: "🍹", art: "#f1dba3",
    options: ["Vaso · 12 oz", "Pomo · 1 litro"]
  },
  {
    id: "croquetas", name: "Croquetas de la casa", category: "salados", categoryName: "Salados",
    description: "De pollo, jamón o pescado. Consulta las variedades del día.", emoji: "🥟", art: "#e8c99a", tag: "FAVORITAS",
    options: ["Orden · 6 fritas", "Docena · congeladas", "Bandeja · 25 fritas", "Bandeja · 50 fritas"]
  },
  {
    id: "pasta-bocaditos", name: "Pasta para bocaditos", category: "salados", categoryName: "Salados",
    description: "Pasta artesanal cremosa para bocaditos y meriendas.", emoji: "🥪", art: "#e6d2b8",
    options: ["Orden · 3 bocaditos", "Orden · 6 bocaditos", "Pote · 454 g", "Bandeja · 25 bocaditos", "Bandeja · 50 bocaditos"]
  },
  {
    id: "sandwich", name: "Sándwich criollo especial", category: "salados", categoryName: "Salados",
    description: "Pan del día con jamón, queso y tortilla de huevo.", emoji: "🥪", art: "#ddc49b",
    options: ["Unidad"]
  },
  {
    id: "empanadillas", name: "Empanadillas y pastelitos", category: "salados", categoryName: "Salados",
    description: "Rellenos variados: queso, carne o guayaba con queso.", emoji: "🥐", art: "#e9d6b7",
    options: ["Unidad", "Paquete · 6 unidades", "Docena · horneada", "Docena · congelada"]
  },
  {
    id: "panetela", name: "Panetela criolla rellena", category: "dulces", categoryName: "Dulces",
    description: "Panetela esponjosa con mermelada artesanal.", emoji: "🍰", art: "#f0d6a6",
    options: ["Porción individual", "Panetela mediana · 6–8 porciones"]
  },
  {
    id: "pudin", name: "Pudín de pan tradicional", category: "dulces", categoryName: "Dulces",
    description: "Receta casera con caramelo y un toque de canela.", emoji: "🍮", art: "#e8c9a2",
    options: ["Porción individual", "Molde familiar · 8–10 porciones"]
  },
  {
    id: "galletas", name: "Galletas y marquesitas", category: "dulces", categoryName: "Dulces",
    description: "Galletas caseras para acompañar el café o compartir.", emoji: "🍪", art: "#ead7ba",
    options: ["Paquete · 6 unidades", "Caja · 20 unidades"]
  },
  {
    id: "flan", name: "Flan casero", category: "dulces", categoryName: "Dulces",
    description: "Flan elaborado a baño María y entregado refrigerado.", emoji: "🍮", art: "#f0dcae",
    options: ["Individual · 4 oz", "Individual · 6 oz"]
  },
  {
    id: "combo-familiar", name: "El Ajetreo Familiar", category: "combos", categoryName: "Combos",
    description: "Para 4–6 personas: bebida, croquetas, bocaditos y un dulce familiar.", emoji: "🧺", art: "#e7d2a8", tag: "PARA COMPARTIR",
    options: ["Con Cold Brew · 500 ml", "Con café con leche · 1 litro"]
  },
  {
    id: "kit-huespedes", name: "Kit Casas de Renta / Huéspedes", category: "combos", categoryName: "Combos",
    description: "Cold Brew, empanadillas, galletas y jugo para recibir a tus huéspedes.", emoji: "🎁", art: "#d9d2c0", tag: "POR ENCARGO",
    options: ["Kit completo · 1 litro de Cold Brew"]
  },
  {
    id: "bandeja-celebracion", name: "Bandeja Celebración y Oficina", category: "combos", categoryName: "Combos",
    description: "Bocaditos, croquetas, repostería surtida y termo de café.", emoji: "🍱", art: "#ead0a8", tag: "MAYOREO",
    options: ["Bandeja completa · según descripción"]
  }
];

const menuAccordion = document.getElementById("menu-accordion");
const searchInput = document.getElementById("menu-search");
const cartPanel = document.getElementById("cart-panel");
const cartOverlay = document.getElementById("cart-overlay");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const floatingCount = document.getElementById("floating-count");
const toast = document.getElementById("toast");
const cart = new Map();
const categories = [
  { id: "bebidas", name: "Bebidas", icon: "assets/emojis/coffee.svg" },
  { id: "salados", name: "Salados", icon: "assets/emojis/barbecue.svg" },
  { id: "dulces", name: "Dulces", icon: "assets/emojis/triangle.svg" },
  { id: "combos", name: "Combos", icon: "assets/emojis/shopping.svg" }
];
const openSections = new Set(); // empieza todo cerrado
let toastTimer;

function productCardHTML(product) {
  return `
    <article class="product-card">
      <div class="product-art" style="--art-bg:${product.art}">
        ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ""}
        <span class="product-emoji" aria-hidden="true">${product.emoji}</span>
      </div>
      <div class="product-info">
        <div class="product-topline"><span class="product-category">${product.categoryName}</span><span class="product-price">Consultar</span></div>
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-controls">
          <select id="option-${product.id}" aria-label="Formato de ${product.name}">
            ${product.options.map((option, index) => `<option value="${index}">${option}</option>`).join("")}
          </select>
          <button class="add-button" type="button" data-add="${product.id}" aria-label="Agregar ${product.name} al pedido">＋</button>
        </div>
      </div>
    </article>`;
}

function renderProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase("es");
  let anyResult = false;

  const html = categories.map((category) => {
    const items = products.filter((product) => {
      if (product.category !== category.id) return false;
      const searchable = `${product.name} ${product.description} ${product.categoryName}`.toLocaleLowerCase("es");
      return searchable.includes(query);
    });
    if (!items.length) return "";
    anyResult = true;
    // Si hay búsqueda, se abren las secciones con resultados
    const isOpen = query ? true : openSections.has(category.id);
    return `
      <section class="acc-section${isOpen ? " open" : ""}" data-section="${category.id}">
        <button class="acc-header" type="button" data-toggle="${category.id}" aria-expanded="${isOpen}" aria-controls="panel-${category.id}" id="header-${category.id}">
          <span class="acc-emoji" aria-hidden="true"><img src="${category.icon}" alt=""></span>
          <span class="acc-title">${category.name}</span>
          <span class="acc-count">${items.length} ${items.length === 1 ? "producto" : "productos"}</span>
          <span class="acc-chevron" aria-hidden="true">▾</span>
        </button>
        <div class="acc-panel" id="panel-${category.id}" role="region" aria-labelledby="header-${category.id}">
          <div class="acc-panel-inner">
            <div class="menu-grid">${items.map(productCardHTML).join("")}</div>
          </div>
        </div>
      </section>`;
  }).join("");

  menuAccordion.innerHTML = anyResult
    ? html
    : '<div class="no-results">No encontramos productos con esa búsqueda. Prueba con otra palabra.</div>';
}

function setSection(sectionId, open) {
  const section = menuAccordion.querySelector(`[data-section="${sectionId}"]`);
  if (open) openSections.add(sectionId); else openSections.delete(sectionId);
  if (!section) return;
  section.classList.toggle("open", open);
  section.querySelector(".acc-header").setAttribute("aria-expanded", String(open));
}

function openCategory(sectionId) {
  searchInput.value = "";
  openSections.add(sectionId);
  renderProducts();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;
  const select = document.getElementById(`option-${productId}`);
  const optionIndex = Number(select.value);
  const option = product.options[optionIndex];
  const key = `${productId}::${optionIndex}`;
  const existing = cart.get(key);
  if (existing) existing.quantity += 1;
  else cart.set(key, { key, productId, name: product.name, option, quantity: 1 });
  updateCart();
  showToast(`${product.name} agregado al pedido`);
}

function updateCart() {
  const items = [...cart.values()];
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalQuantity;
  floatingCount.textContent = totalQuantity;
  document.getElementById("send-order").disabled = totalQuantity === 0;

  const { total, missing } = getTotal(items);
document.getElementById("cart-total").textContent = !totalQuantity
  ? "—"
  : missing ? `${formatPrice(total)} + por confirmar` : formatPrice(total);
  
  if (!items.length) {
    cartItems.innerHTML = '<div class="empty-cart"><span>＋</span><h3>Tu pedido está vacío</h3><p>Agrega algo rico desde el menú y aparecerá aquí.</p></div>';
    return;
  }

  cartItems.innerHTML = items.map((item) => `
    <div class="cart-row">
      <div><div class="cart-row-name">${item.name}</div><div class="cart-row-option">${item.option}${PRICES[item.key] != null ? ` · ${formatPrice(PRICES[item.key] * item.quantity)}` : ""}</div></div>
      <div class="cart-row-actions">
        <button type="button" data-cart-action="minus" data-key="${item.key}" aria-label="Quitar una unidad">−</button>
        <strong>${item.quantity}</strong>
        <button type="button" data-cart-action="plus" data-key="${item.key}" aria-label="Añadir una unidad">＋</button>
        <button type="button" class="remove-row" data-cart-action="remove" data-key="${item.key}" aria-label="Eliminar producto">×</button>
      </div>
    </div>
  `).join("");
}

function openCart() {
  cartPanel.classList.add("open");
  cartPanel.setAttribute("aria-hidden", "false");
  cartOverlay.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("customer-area").focus({ preventScroll: true });
}

function closeCart() {
  cartPanel.classList.remove("open");
  cartPanel.setAttribute("aria-hidden", "true");
  cartOverlay.hidden = true;
  document.body.style.overflow = "";
}

function sendOrder() {
  const items = [...cart.values()];
  if (!items.length) {
    showToast("Agrega al menos un producto antes de enviar.");
    return;
  }
  const area = document.getElementById("customer-area").value.trim();
  const notes = document.getElementById("customer-notes").value.trim();
  if (!area) {
    document.getElementById("customer-area").focus();
    showToast("Escribe tu zona o dirección de entrega.");
    return;
  }

  if (!/^\d{8,15}$/.test(WHATSAPP_NUMBER)) {
    showToast("Falta configurar el número de WhatsApp del negocio en app.js.");
    return;
  }

  const lines = items.map((item) => {
  const price = PRICES[item.key];
  const subtotal = price != null ? ` — ${formatPrice(price * item.quantity)}` : " — precio por confirmar";
  return `• ${item.quantity} x ${item.name} (${item.option})${subtotal}`;
});
const { total, missing } = getTotal(items);
const totalLine = missing
  ? `*Total parcial: ${formatPrice(total)}* (hay productos con precio por confirmar)`
  : `*Total: ${formatPrice(total)}*`;

const message = [
  "¡Hola, El Ajetreo! Quiero realizar este pedido:",
  "",
  ...lines,
  "",
  totalLine,
  "",
  `Zona/dirección de entrega: ${area}`,
  notes ? `Notas: ${notes}` : "",
  "",
  "Por favor, confirmen disponibilidad y costo de envío. ¡Gracias!"
].filter((line, i, arr) => line !== "" || arr[i - 1] !== "").join("\n");

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

menuAccordion.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  if (addButton) { addToCart(addButton.dataset.add); return; }
  const header = event.target.closest("[data-toggle]");
  if (header) {
    setSection(header.dataset.toggle, header.getAttribute("aria-expanded") !== "true");
  }
});

cartItems.addEventListener("click", (event) => {
  const button = event.target.closest("[data-cart-action]");
  if (!button) return;
  const item = cart.get(button.dataset.key);
  if (!item) return;
  if (button.dataset.cartAction === "plus") item.quantity += 1;
  if (button.dataset.cartAction === "minus") item.quantity -= 1;
  if (button.dataset.cartAction === "remove" || item.quantity <= 0) cart.delete(button.dataset.key);
  updateCart();
});

document.getElementById("expand-all").addEventListener("click", () => {
  categories.forEach((category) => setSection(category.id, true));
});
document.getElementById("collapse-all").addEventListener("click", () => {
  searchInput.value = "";
  openSections.clear();
  renderProducts();
});

searchInput.addEventListener("input", renderProducts);
document.getElementById("open-cart").addEventListener("click", openCart);
document.getElementById("floating-order").addEventListener("click", openCart);
document.getElementById("close-cart").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);
document.getElementById("send-order").addEventListener("click", sendOrder);
document.getElementById("clear-cart").addEventListener("click", () => { cart.clear(); updateCart(); showToast("Pedido vaciado."); });
document.querySelector("[data-show-combos]").addEventListener("click", () => {
  openCategory("combos");
});
document.getElementById("mobile-menu-toggle").addEventListener("click", () => {
  const nav = document.querySelector(".main-nav");
  const isOpen = nav.classList.toggle("open");
  document.getElementById("mobile-menu-toggle").setAttribute("aria-expanded", String(isOpen));
});
document.querySelectorAll(".main-nav a").forEach((link) => link.addEventListener("click", () => {
  document.querySelector(".main-nav").classList.remove("open");
  document.getElementById("mobile-menu-toggle").setAttribute("aria-expanded", "false");
}));
document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeCart(); });
document.getElementById("current-year").textContent = new Date().getFullYear();

function updateHours() {
  const items = [...document.querySelectorAll("#hours-list li")];
  const status = document.getElementById("open-status");
  if (!items.length || !status) return;
  const now = new Date();
  const today = now.getDay();
  const minutes = now.getHours() * 60 + now.getMinutes();
  const toMin = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };

  items.forEach((li) => li.classList.toggle("today", Number(li.dataset.day) === today));

  const li = items.find((item) => Number(item.dataset.day) === today);
  const isOpen = li && li.dataset.open && minutes >= toMin(li.dataset.open) && minutes < toMin(li.dataset.close);
  status.textContent = isOpen ? "● Abierto ahora" : "● Cerrado ahora";
  status.className = `hours-status ${isOpen ? "open" : "closed"}`;
}
updateHours();

renderProducts();
updateCart();
