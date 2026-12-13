/* Browser-side data layer (no server).
   Products: published list in data/products.json, plus admin edits saved in this browser.
   Orders and cart: saved in this browser (localStorage).
   Swap these functions for a real backend later without touching the pages. */
(function () {
  const K = { products: "pa_products_v1", orders: "pa_orders_v1", cart: "pa_cart_v1" };
  const read = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const write = (k, v) => { localStorage.setItem(k, JSON.stringify(v)); };

  const Store = {
    base: "", // admin sets "../"
    STATUSES: ["New Order", "Confirmed", "Processing", "Shipped", "Out for Delivery", "Delivered", "Cancelled", "Refund Initiated"],

    /* ----- products ----- */
    async publishedProducts() {
      const r = await fetch(Store.base + "data/products.json", { cache: "no-cache" });
      if (!r.ok) throw new Error("products.json not found");
      return r.json();
    },
    async products() {
      const local = read(K.products, null);
      return Array.isArray(local) ? local : Store.publishedProducts();
    },
    hasLocalProducts() { return Array.isArray(read(K.products, null)); },
    saveProducts(list) { write(K.products, list); },
    resetProducts() { localStorage.removeItem(K.products); },

    /* ----- cart: [{id, qty}] ----- */
    cart() { return read(K.cart, []); },
    _saveCart(c) { write(K.cart, c); window.dispatchEvent(new CustomEvent("pa:cart")); },
    cartCount() { return Store.cart().reduce((n, i) => n + i.qty, 0); },
    cartAdd(id, qty = 1) {
      const c = Store.cart(), it = c.find(i => i.id === id);
      it ? (it.qty = Math.min(20, it.qty + qty)) : c.push({ id, qty });
      Store._saveCart(c);
    },
    cartSet(id, qty) {
      let c = Store.cart();
      c = qty <= 0 ? c.filter(i => i.id !== id) : c.map(i => (i.id === id ? { ...i, qty: Math.min(20, qty) } : i));
      Store._saveCart(c);
    },
    cartClear() { Store._saveCart([]); },

    /* ----- orders ----- */
    orders() { return read(K.orders, []); },
    saveOrders(list) { write(K.orders, list); },
    newOrderId() {
      const d = new Date(), p = n => String(n).padStart(2, "0");
      return "PA" + String(d.getFullYear()).slice(2) + p(d.getMonth() + 1) + p(d.getDate()) + "-" + Math.random().toString(36).slice(2, 6).toUpperCase();
    },
    addOrder(order) { const l = Store.orders(); l.unshift(order); Store.saveOrders(l); },
    updateOrder(id, patch) { Store.saveOrders(Store.orders().map(o => (o.id === id ? { ...o, ...patch } : o))); }
  };

  window.Store = Store;
  window.addEventListener("storage", e => { if (e.key === K.cart) window.dispatchEvent(new CustomEvent("pa:cart")); });
})();
