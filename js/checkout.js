/* Checkout: validate, save order, email it to the store (EmailJS), show confirmation */
(async function () {
  const S = window.SITE, e = PA.esc, inr = PA.inr;
  const root = document.getElementById("root");
  const products = await PA.loadProducts();

  // Keep only in-stock items that still exist
  let removed = [];
  let cart = Store.cart().filter(i => {
    const p = products.find(x => x.id === i.id);
    if (!p || !p.inStock) { removed.push(p ? p.name : i.id); return false; }
    return true;
  });
  if (removed.length) { localStorage.setItem("pa_cart_v1", JSON.stringify(cart)); window.dispatchEvent(new CustomEvent("pa:cart")); }

  const lines = () => Store.cart().map(i => ({ ...i, p: products.find(x => x.id === i.id) })).filter(l => l.p);
  const total = ls => ls.reduce((s, l) => s + l.p.price * l.qty, 0);

  function empty(msg) {
    root.innerHTML = `<div class="success"><h2>${msg}</h2><p class="lead" style="margin:10px auto 26px">Add something from our collection to get started.</p><a class="btn btn-primary" href="shop.html">Browse products</a></div>`;
  }
  if (!lines().length) { empty("Your cart is empty"); return; }

  function render() {
    const ls = lines();
    root.innerHTML = `
    <div class="co-wrap">
      <form class="form-card" id="form" novalidate>
        ${removed.length ? `<div class="notice fail" style="display:block;margin:0 0 20px">Removed (out of stock): ${e(removed.join(", "))}</div>` : ""}
        <h3 style="margin-bottom:22px;font-size:1.8rem">Delivery details</h3>
        <div class="row2">
          <div class="field"><label for="name">Full name *</label><input class="input" id="name" autocomplete="name"><div class="err">Please enter your name.</div></div>
          <div class="field"><label for="phone">Phone *</label><input class="input" id="phone" type="tel" autocomplete="tel"><div class="err">Enter a valid 10-digit phone number.</div></div>
        </div>
        <div class="field"><label for="email">Email *</label><input class="input" id="email" type="email" autocomplete="email"><div class="err">Please enter a valid email.</div></div>
        <div class="field"><label for="address">Address *</label><textarea id="address" style="min-height:90px" autocomplete="street-address"></textarea><div class="err">Please enter your full address.</div></div>
        <div class="row2">
          <div class="field"><label for="city">City *</label><input class="input" id="city" autocomplete="address-level2"><div class="err">Please enter your city.</div></div>
          <div class="field"><label for="pin">Pincode *</label><input class="input" id="pin" inputmode="numeric" maxlength="6" autocomplete="postal-code"><div class="err">Enter a valid 6-digit pincode.</div></div>
        </div>
        <div class="field"><label for="state">State *</label><input class="input" id="state" autocomplete="address-level1"><div class="err">Please enter your state.</div></div>
        <div class="field"><label for="note">Order note (optional)</label><input class="input" id="note"></div>
        <div class="pay-opt"><span style="font-size:1.4rem">💵</span><div>Cash on Delivery<small>Pay when your order arrives</small></div></div>
        <div class="hp" aria-hidden="true"><label>Leave empty<input id="website" tabindex="-1" autocomplete="off"></label></div>
        <button class="btn btn-primary" id="place" type="submit" style="width:100%">Place order</button>
        <div class="notice" id="notice" role="status"></div>
      </form>

      <aside class="summary">
        <h3>Order summary</h3>
        ${ls.map(l => `<div class="sum-item"><img src="${e(l.p.image)}" alt=""><div><b>${e(l.p.name)}</b><small>${e(l.p.size || "")} × ${l.qty}</small></div><b>${inr(l.p.price * l.qty)}</b></div>`).join("")}
        <div class="sum-row"><span>Subtotal</span><span>${inr(total(ls))}</span></div>
        <div class="sum-row"><span>Delivery</span><span>Free</span></div>
        <div class="sum-row total"><span>Total</span><b>${inr(total(ls))}</b></div>
        <div class="cod">🌿 <span>100% herbal products, delivered free across India.</span></div>
      </aside>
    </div>`;
    bind();
  }

  const rules = {
    name: v => v.trim().length >= 2,
    phone: v => v.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "").length === 10,
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
    address: v => v.trim().length >= 8,
    city: v => v.trim().length >= 2,
    pin: v => /^\d{6}$/.test(v.trim()),
    state: v => v.trim().length >= 2
  };

  function bind() {
    const form = document.getElementById("form"), notice = document.getElementById("notice"), btn = document.getElementById("place");
    form.addEventListener("input", ev => ev.target.closest(".field")?.classList.remove("bad"));
    form.addEventListener("submit", async ev => {
      ev.preventDefault();
      if (document.getElementById("website").value) return; // honeypot
      let ok = true, first = null;
      Object.keys(rules).forEach(id => {
        const el = document.getElementById(id), good = rules[id](el.value);
        el.closest(".field").classList.toggle("bad", !good);
        if (!good) { ok = false; first = first || el; }
      });
      if (!ok) { first.focus(); return; }

      const ls = lines();
      if (!ls.length) { empty("Your cart is empty"); return; }
      const v = id => document.getElementById(id).value.trim();
      const order = {
        id: Store.newOrderId(),
        createdAt: new Date().toISOString(),
        status: "New Order",
        payment: "Cash on Delivery",
        customer: { name: v("name"), phone: v("phone"), email: v("email") },
        address: `${v("address")}, ${v("city")}, ${v("state")} - ${v("pin")}`,
        note: v("note"),
        items: ls.map(l => ({ id: l.id, name: l.p.name, size: l.p.size, price: l.p.price, qty: l.qty })),
        total: total(ls),
        emailStatus: "not-configured"
      };

      btn.disabled = true; btn.textContent = "Placing order…";
      const cfg = S.emailjs;
      if (cfg.publicKey && cfg.serviceId && cfg.orderTemplateId && window.emailjs) {
        try {
          await emailjs.send(cfg.serviceId, cfg.orderTemplateId, {
            order_id: order.id,
            customer_name: order.customer.name,
            customer_email: order.customer.email,
            customer_phone: order.customer.phone,
            address: order.address,
            note: order.note || "-",
            payment: order.payment,
            items: order.items.map(i => `${i.qty} x ${i.name} (${i.size}) - Rs ${i.price * i.qty}`).join("\n"),
            total: "Rs " + order.total,
            reply_to: order.customer.email
          }, { publicKey: cfg.publicKey });
          order.emailStatus = "sent";
        } catch (err) { console.error(err); order.emailStatus = "failed"; }
      }
      Store.addOrder(order);
      Store.cartClear();
      success(order);
    });
  }

  function success(o) {
    scrollTo({ top: 0, behavior: "instant" });
    root.innerHTML = `
    <div class="success">
      <div class="tick"><svg viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg></div>
      <h2>Your order has been placed!</h2>
      <p class="lead" style="margin:0 auto">Thank you, ${e(o.customer.name.split(" ")[0])}. We'll confirm your order shortly and deliver it to you. Pay ${inr(o.total)} on delivery.</p>
      <div class="oid">${e(o.id)}</div>
      <p style="color:var(--muted);font-size:.9rem;margin-bottom:28px">Keep this order number for reference.<br>Questions? <a href="mailto:${S.email}" style="text-decoration:underline">${S.email}</a></p>
      <a class="btn btn-primary" href="shop.html">Continue shopping</a>
    </div>`;
  }

  render();
})();
