// ===== Integrasi Telegram =====
const tg = window.Telegram?.WebApp;
if (tg) { tg.ready(); tg.expand(); }

const rp = (n) => CONFIG.currency + n.toLocaleString("id-ID");
let activeCategory = "Semua";
let cart = {}; // id -> qty
let detailProduct = null, detailQty = 1;

const $ = (s) => document.querySelector(s);

// Header dari config + sapaan user Telegram
document.title = CONFIG.businessName;
$("#businessName").textContent = CONFIG.businessName;
$("#tagline").textContent = CONFIG.tagline;
const user = tg?.initDataUnsafe?.user;
if (user?.first_name) $("#greeting").textContent = `Halo, ${user.first_name}!`;

// Kategori
function renderCategories() {
  $("#categories").innerHTML = CONFIG.categories.map((c) =>
    `<button class="${c === activeCategory ? "active" : ""}" onclick="setCategory('${c}')">${c}</button>`
  ).join("");
}
window.setCategory = (c) => { activeCategory = c; renderCategories(); renderProducts(); };

// Produk (filter kategori + pencarian)
function renderProducts() {
  const q = $("#search").value.toLowerCase();
  const list = CONFIG.products.filter((p) =>
    (activeCategory === "Semua" || p.category === activeCategory) &&
    p.name.toLowerCase().includes(q)
  );
  $("#products").innerHTML = list.length ? list.map((p) => `
    <div class="card" onclick="openDetail(${p.id})">
      <div class="icon">${p.icon || "📦"}</div>
      <b>${p.name}</b><p>${p.desc}</p>
      <div class="price">${rp(p.price)}</div>
    </div>`).join("") : `<p class="empty">Tidak ada produk.</p>`;
}
window.openDetail = (id) => {
  detailProduct = CONFIG.products.find((p) => p.id === id);
  detailQty = 1; $("#detailQty").textContent = 1;
  $("#detailContent").innerHTML = `
    <div style="font-size:48px">${detailProduct.icon || "📦"}</div>
    <h2>${detailProduct.name}</h2><p>${detailProduct.desc}</p>
    <b>${rp(detailProduct.price)}</b>`;
  $("#detailDialog").showModal();
};
$("#detailMinus").onclick = () => { detailQty = Math.max(1, detailQty - 1); $("#detailQty").textContent = detailQty; };
$("#detailPlus").onclick = () => { detailQty++; $("#detailQty").textContent = detailQty; };
$("#detailClose").onclick = () => $("#detailDialog").close();
$("#detailAdd").onclick = () => {
  cart[detailProduct.id] = (cart[detailProduct.id] || 0) + detailQty;
  $("#detailDialog").close(); renderCart();
  tg?.HapticFeedback?.notificationOccurred("success");
};

// Keranjang
function cartEntries() {
  return Object.entries(cart).map(([id, qty]) => ({
    product: CONFIG.products.find((p) => p.id == id), qty,
  })).filter((e) => e.product);
}
function renderCart() {
  const entries = cartEntries();
  const total = entries.reduce((s, e) => s + e.product.price * e.qty, 0);
  $("#cartBox").hidden = entries.length === 0;
  $("#cartItems").innerHTML = entries.map((e) =>
    `<p>• ${e.product.name} × ${e.qty} — ${rp(e.product.price * e.qty)}</p>`).join("");
  $("#cartTotal").textContent = rp(total);

  // MainButton bawaan Telegram: muncul saat ada isi keranjang
  if (tg && entries.length) {
    tg.MainButton.setText(`Checkout • ${rp(total)}`).show().onClick(() => $("#cartBox").scrollIntoView({ behavior: "smooth" }));
  } else tg?.MainButton?.hide();
}

// Checkout -> pesan WhatsApp terformat + sendData ke bot (jika tersedia)
$("#checkoutForm").addEventListener("submit", (ev) => {
  ev.preventDefault();
  const lines = cartEntries().map((e) => `• ${e.product.name} x${e.qty} = ${rp(e.product.price * e.qty)}`);
  const total = cartEntries().reduce((s, e) => s + e.product.price * e.qty, 0);
  const text =
`Halo ${CONFIG.businessName}, saya mau pesan:

${lines.join("\n")}
Total: ${rp(total)}

Nama: ${$("#custName").value}
${$("#custAddr").value}
${$("#custNote").value}`;
  // Data juga dikirim ke bot (hanya berfungsi jika Mini App dibuka dari keyboard button)
  try { tg?.sendData(JSON.stringify({ type: "order", items: cart, total })); } catch {}
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
});

$("#search").addEventListener("input", renderProducts);
renderCategories(); renderProducts(); renderCart();
