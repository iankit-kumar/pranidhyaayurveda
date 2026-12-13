/* Shared behaviour: header, cart drawer, footer, intro loader, animations, product helpers */
(function () {
  const S = window.SITE;
  const root = document.documentElement;
  const page = document.body.dataset.page || "";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const WA = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C9 3 3.4 8.6 3.4 15.5c0 2.3.6 4.4 1.7 6.3L3 29l7.4-2c1.8 1 3.7 1.5 5.6 1.5 7 0 12.6-5.6 12.6-12.5S23 3 16 3Zm0 22.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-4.4 1.2 1.2-4.3-.3-.4a10 10 0 0 1-1.5-5.3C5.6 9.9 10.3 5.3 16 5.3s10.4 4.6 10.4 10.3S21.700 25.800 16 25.800Zm5.700-7.600c-.3-.2-1.800-.9-2.100-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.200-.2.2-.3.2-.6.1-.3-.2-1.300-.5-2.400-1.500-.9-.8-1.500-1.800-1.700-2.100-.2-.3 0-.5.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.2-.7-1.700-1-2.300-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.500s1.100 2.900 1.200 3.100c.2.200 2.100 3.300 5.200 4.500 3 1.200 3 .8 3.600.7.6-.1 1.800-.7 2-1.400.3-.7.3-1.300.2-1.400-.1-.2-.3-.2-.6-.4Z"/></svg>';
  const IG = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>';
  const FB = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.5 1.6-1.5h1.7V3.4c-.3 0-1.300-.1-2.400-.1-2.400 0-4.100 1.500-4.100 4.200v2.300H7.600V13h2.700v8h3.200Z"/></svg>';
  const BAG = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>';

  const nav = [
    ["index.html", "Home", "home"],
    ["shop.html", "Shop", "shop"],
    ["about.html", "About", "about"],
    ["inquiry.html", "Inquiry", "inquiry"],
  ];

  const header = `
  <div class="announce"><span>Free delivery across India</span><i>✦</i><span>Cash on Delivery</span><i>✦</i><span class="hide-sm">100% herbal, zero preservatives</span></div>
  <header class="site-header"><div class="nav">
    <a class="brand" href="index.html"><img src="${S.logo}" alt="" width="34" height="34"><span>${S.brand}</span></a>
    <ul class="nav-links">
      ${nav.map(n => `<li><a href="${n[0]}" class="${page === n[2] ? "active" : ""}">${n[1]}</a></li>`).join("")}
    </ul>
    <div class="nav-actions">
      <button class="cart-btn" aria-label="Open cart">${BAG}<span class="cart-count" hidden>0</span></button>
      <button class="menu-toggle" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>
    </div>
  </div></header>
  <div class="drawer-overlay"></div>
  <aside class="drawer" aria-label="Shopping cart" aria-hidden="true">
    <div class="drawer-head"><h3>Your cart</h3><button class="drawer-close" aria-label="Close cart">✕</button></div>
    <div class="drawer-body" id="drawerBody"></div>
    <div class="drawer-foot" id="drawerFoot"></div>
  </aside>`;

  const footer = `
  <footer class="site-footer"><div class="container">
    <div class="foot-grid">
      <div>
        <a class="brand" href="index.html"><img src="${S.logo}" alt="" width="34" height="34"><span>${S.brand}</span></a>
        <p>Authentic Ayurvedic care inspired by the Charaka Samhita. 100% herbal, chemical free, zero preservatives.</p>
        <div class="social"><a href="${S.instagram}" target="_blank" rel="noopener" aria-label="Pranidhya Ayurveda on Instagram">${IG}</a><a href="${S.facebook}" target="_blank" rel="noopener" aria-label="Pranidhya Ayurveda on Facebook">${FB}</a></div>
      </div>
      <div><h4>Explore</h4><ul>
        <li><a href="index.html">Home</a></li><li><a href="shop.html">Shop</a></li>
        <li><a href="about.html">About Us</a></li><li><a href="inquiry.html">Inquiry</a></li></ul></div>
      <div><h4>Shop</h4><ul>
        <li><a href="shop.html?cat=Face%20Care">Face Care</a></li>
        <li><a href="shop.html?cat=Hair%20Care">Hair Care</a></li></ul></div>
      <div><h4>Contact</h4><ul>
        <li>${S.address}</li>
        <li><a href="mailto:${S.email}">${S.email}</a></li>
        <li><a href="tel:${S.phone.replace(/\s/g, "")}">${S.phone}</a></li></ul></div>
    </div>
    <div class="foot-bottom"><span>© ${new Date().getFullYear()} ${S.brand}. All rights reserved.</span><span>Free delivery across India</span></div>
  </div>
  <div class="wordmark" aria-hidden="true">PRANIDHYA</div></footer>
  <a class="wa" href="https://wa.me/${S.whatsapp}?text=${encodeURIComponent("Hello, I'd like to know more about your products.")}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${WA}</a>`;

  document.body.insertAdjacentHTML("afterbegin", header);
  document.body.insertAdjacentHTML("beforeend", footer);

  const toggle = document.querySelector(".menu-toggle");
  const links = document.querySelector(".nav-links");
  const siteHeader = document.querySelector(".site-header");
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
    document.body.style.overflow = open ? "hidden" : "";
  });
  const onScroll = () => siteHeader.classList.toggle("scrolled", scrollY > 30);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- helpers ---------- */
  const inr = n => "₹" + Number(n).toLocaleString("en-IN");
  const pct = p => (p.mrp && p.mrp > p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  let cache;
  function loadProducts() { cache = cache || Store.products(); return cache; }

  function priceHTML(p) {
    const off = pct(p);
    return `<div class="price-row"><span class="price">${inr(p.price)}</span>${off ? `<span class="mrp">${inr(p.mrp)}</span><span class="off">${off}% off</span>` : ""}</div>`;
  }

  function addBtn(p, cls = "btn-primary btn-sm") {
    return p.inStock
      ? `<button class="btn ${cls}" data-add="${esc(p.id)}">Add to cart</button>`
      : `<button class="btn btn-ghost btn-sm" disabled style="opacity:.5;cursor:not-allowed">Out of stock</button>`;
  }

  function cardHTML(p, i = 0) {
    const off = pct(p);
    return `
    <article class="card reveal" style="--d:${i * 0.1}s">
      ${!p.inStock ? '<span class="ribbon out">Out of stock</span>' : off ? `<span class="ribbon">Save ${off}%</span>` : ""}
      <a class="card-img" href="product.html?id=${encodeURIComponent(p.id)}"><img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy"></a>
      <div class="card-body">
        <span class="card-cat">${esc(p.category)}</span>
        <h3><a href="product.html?id=${encodeURIComponent(p.id)}">${esc(p.name)}</a></h3>
        <p>${esc(p.short)}</p>
        ${priceHTML(p)}
        <div class="card-actions">
          <a class="btn btn-ghost btn-sm" href="product.html?id=${encodeURIComponent(p.id)}">Details</a>
          ${addBtn(p)}
        </div>
      </div>
    </article>`;
  }

  /* ---------- cart drawer ---------- */
  const drawer = document.querySelector(".drawer");
  const overlay = document.querySelector(".drawer-overlay");
  const countEl = document.querySelector(".cart-count");

  function openDrawer() {
    renderDrawer();
    drawer.classList.add("open"); overlay.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeDrawer() {
    drawer.classList.remove("open"); overlay.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  async function cartLines() {
    const products = await loadProducts();
    return Store.cart().map(i => ({ ...i, p: products.find(x => x.id === i.id) })).filter(l => l.p);
  }
  function updateBadge() {
    const n = Store.cartCount();
    countEl.textContent = n; countEl.hidden = n === 0;
  }
  async function renderDrawer() {
    const lines = await cartLines();
    const body = document.getElementById("drawerBody"), foot = document.getElementById("drawerFoot");
    if (!lines.length) {
      body.innerHTML = `<div class="drawer-empty"><div class="big">🌿</div><p>Your cart is empty.</p><a class="btn btn-primary btn-sm" href="shop.html">Browse products</a></div>`;
      foot.innerHTML = ""; return;
    }
    body.innerHTML = lines.map(l => `
      <div class="line">
        <img src="${esc(l.p.image)}" alt="">
        <div class="line-info">
          <b>${esc(l.p.name)}</b><small>${esc(l.p.size || "")}</small>
          <div class="qty"><button data-dec="${esc(l.id)}" aria-label="Decrease">−</button><span>${l.qty}</span><button data-inc="${esc(l.id)}" aria-label="Increase">+</button></div>
        </div>
        <div class="line-end"><b>${inr(l.p.price * l.qty)}</b><button class="rm" data-rm="${esc(l.id)}">Remove</button></div>
      </div>`).join("");
    const sub = lines.reduce((s, l) => s + l.p.price * l.qty, 0);
    foot.innerHTML = `
      <div class="sum"><span>Subtotal</span><b>${inr(sub)}</b></div>
      <p class="mini">Free delivery across India. Pay on delivery.</p>
      <a class="btn btn-gold" href="checkout.html" style="width:100%">Checkout</a>`;
  }
  document.querySelector(".cart-btn").addEventListener("click", openDrawer);
  document.querySelector(".drawer-close").addEventListener("click", closeDrawer);
  overlay.addEventListener("click", closeDrawer);
  addEventListener("keydown", e => { if (e.key === "Escape") closeDrawer(); });
  drawer.addEventListener("click", e => {
    const t = e.target, cart = Store.cart();
    const get = id => (cart.find(i => i.id === id) || { qty: 0 }).qty;
    if (t.dataset.inc) Store.cartSet(t.dataset.inc, get(t.dataset.inc) + 1);
    else if (t.dataset.dec) Store.cartSet(t.dataset.dec, get(t.dataset.dec) - 1);
    else if (t.dataset.rm) Store.cartSet(t.dataset.rm, 0);
  });
  window.addEventListener("pa:cart", () => { updateBadge(); if (drawer.classList.contains("open")) renderDrawer(); });
  updateBadge();

  // Global "Add to cart" buttons
  document.addEventListener("click", async e => {
    const b = e.target.closest("[data-add]");
    if (!b) return;
    const products = await loadProducts();
    const p = products.find(x => x.id === b.dataset.add);
    if (!p || !p.inStock) return;
    Store.cartAdd(p.id, 1);
    if (b.dataset.buy !== undefined) { location.href = "checkout.html"; return; }
    openDrawer();
  });

  /* ---------- intro loader (home page, once per session) ---------- */
  const ready = () => root.classList.add("ready");
  if (root.classList.contains("intro")) {
    const word = "Pranidhya".split("").map((c, i) => `<span style="--i:${i}">${c}</span>`).join("");
    document.body.insertAdjacentHTML("afterbegin",
      `<div class="loader"><div class="loader-inner">
        <img class="loader-logo" src="${S.logo}" alt="">
        <div class="loader-word">${word}</div>
        <div class="loader-sub">Ayurveda</div>
        <div class="loader-bar"><i></i></div></div></div>`);
    const l = document.querySelector(".loader");
    requestAnimationFrame(() => requestAnimationFrame(() => l.classList.add("run")));
    setTimeout(() => { l.classList.add("done"); setTimeout(ready, 380); setTimeout(() => l.remove(), 1300); }, 2100);
    setTimeout(ready, 4500); // failsafe
    try { sessionStorage.setItem("pa_intro", "1"); } catch (e) {}
  } else {
    requestAnimationFrame(() => requestAnimationFrame(ready));
  }

  /* ---------- scroll reveal + count-up ---------- */
  function count(el) {
    const to = +el.dataset.count, suffix = el.dataset.suffix || "";
    if (reduce) { el.textContent = to + suffix; return; }
    const t0 = performance.now(), dur = 1600;
    (function tick(t) {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4);
      el.textContent = Math.round(to * e) + suffix;
      if (k < 1) requestAnimationFrame(tick);
    })(t0);
  }
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver(es => es.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        if (e.target.dataset.count !== undefined) count(e.target);
        io.unobserve(e.target);
      }), { threshold: .15 })
    : null;
  function reveal(r = document) {
    r.querySelectorAll(".reveal:not(.in), [data-count]:not(.counted)").forEach(el => {
      el.classList.add(el.dataset.count !== undefined ? "counted" : "x");
      io ? io.observe(el) : (el.classList.add("in"), el.dataset.count !== undefined && count(el));
    });
  }
  reveal();

  /* ---------- mouse parallax on hero visuals ---------- */
  const hero = document.querySelector(".hero");
  if (hero && !reduce && matchMedia("(hover:hover)").matches) {
    const items = hero.querySelectorAll("[data-depth]");
    hero.addEventListener("mousemove", e => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      items.forEach(el => {
        const d = +el.dataset.depth;
        el.style.setProperty("--px", (x * d) + "px");
        el.style.setProperty("--py", (y * d) + "px");
      });
    });
  }

  window.PA = { loadProducts, cardHTML, priceHTML, addBtn, inr, pct, esc, reveal, openDrawer };
})();
