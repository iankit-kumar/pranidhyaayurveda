/* Inquiry form -> EmailJS (falls back to mailto if EmailJS isn't configured) */
(async function () {
  const S = window.SITE;
  const form = document.getElementById("form");
  const notice = document.getElementById("notice");
  const btn = document.getElementById("send");
  const select = document.getElementById("product");

  // Contact card
  const iEmail = document.getElementById("iEmail");
  iEmail.textContent = S.email; iEmail.href = "mailto:" + S.email;
  const iPhone = document.getElementById("iPhone");
  iPhone.textContent = S.phone; iPhone.href = "tel:" + S.phone.replace(/\s/g, "");
  document.getElementById("iAddr").textContent = S.address;
  document.getElementById("iWa").href = "https://wa.me/" + S.whatsapp;

  // Product dropdown (+ preselect from ?product=)
  try {
    const products = await PA.loadProducts();
    products.forEach(p => select.add(new Option(p.name + " (" + p.size + ")", p.name + " (" + p.size + ")")));
    const want = new URLSearchParams(location.search).get("product");
    const hit = products.find(p => p.id === want);
    if (hit) select.value = hit.name + " (" + hit.size + ")";
  } catch (e) { /* dropdown keeps default option */ }

  const rules = {
    name: v => v.trim().length >= 2,
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
    phone: v => v.replace(/\D/g, "").length >= 10,
    message: v => v.trim().length >= 5
  };
  function validate() {
    let ok = true;
    Object.keys(rules).forEach(id => {
      const el = document.getElementById(id);
      const good = rules[id](el.value);
      el.closest(".field").classList.toggle("bad", !good);
      if (!good) ok = false;
    });
    return ok;
  }
  form.addEventListener("input", e => e.target.closest(".field")?.classList.remove("bad"));

  function show(type, text) { notice.className = "notice " + type; notice.textContent = text; }

  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (document.getElementById("website").value) return; // honeypot: bots fill this
    if (!validate()) return;

    const params = {
      from_name: form.from_name.value.trim(),
      from_email: form.from_email.value.trim(),
      phone: form.phone.value.trim(),
      product: form.product.value,
      message: form.message.value.trim(),
      reply_to: form.from_email.value.trim()
    };
    const cfg = S.emailjs;

    if (!cfg.publicKey || !cfg.serviceId || !cfg.templateId || !window.emailjs) {
      const body = `Name: ${params.from_name}\nEmail: ${params.from_email}\nPhone: ${params.phone}\nProduct: ${params.product}\n\n${params.message}`;
      location.href = `mailto:${S.email}?subject=${encodeURIComponent("Website inquiry: " + params.product)}&body=${encodeURIComponent(body)}`;
      show("ok", "Your email app should open with the inquiry ready to send.");
      return;
    }

    btn.disabled = true; btn.textContent = "Sending…";
    try {
      await emailjs.send(cfg.serviceId, cfg.templateId, params, { publicKey: cfg.publicKey });
      form.reset();
      show("ok", "Thank you! Your inquiry has been sent. We'll get back to you shortly.");
    } catch (err) {
      console.error(err);
      show("fail", `Sorry, something went wrong. Please try again or email us at ${S.email}.`);
    } finally {
      btn.disabled = false; btn.textContent = "Send inquiry";
    }
  });
})();
