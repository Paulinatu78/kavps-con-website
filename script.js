/* KAVPS LTD site settings */
const BUSINESS_WHATSAPP = "23299803229";      // country code + digits only, no + or spaces
const BUSINESS_PHONE = "+232 99 803 229";
const CURRENCY = "Le";                        // Leones
/* Inventory lives in products.js */

const $ = id => document.getElementById(id);
const money = n => `${CURRENCY} ${Number(n).toLocaleString('en-US')}`;
const priceText = p => p.price > 0 ? money(p.price) : 'Request a quote';
const byId = id => PRODUCTS.find(p => p.id === id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- Basket (saved in the browser) ---------- */
let basket = [];   // [{id, qty}]
try { basket = JSON.parse(localStorage.getItem('kavps-basket') || '[]').filter(i => byId(i.id)); } catch (e) { basket = []; }
const saveBasket = () => { try { localStorage.setItem('kavps-basket', JSON.stringify(basket)); } catch (e) {} };
const maxQty = p => p.stock === null ? 99 : p.stock;
const basketCount = () => basket.reduce((n, i) => n + i.qty, 0);

function addToBasket(id) {
  const p = byId(id); if (!p || p.stock === 0) return;
  const line = basket.find(i => i.id === id);
  if (line) { if (line.qty < maxQty(p)) line.qty++; else return alert(`Only ${p.stock} of "${p.name}" in stock.`); }
  else basket.push({id, qty: 1});
  saveBasket(); renderBasket(); openCart();
}
function changeQty(id, d) {
  const line = basket.find(i => i.id === id), p = byId(id); if (!line) return;
  const q = line.qty + d;
  if (q <= 0) basket = basket.filter(i => i.id !== id);
  else if (q <= maxQty(p)) line.qty = q;
  saveBasket(); renderBasket();
}
function renderBasket() {
  $('cart-count').textContent = basketCount();
  const empty = !basket.length;
  $('cart-items').innerHTML = empty ? '<p class="cart-empty">Your basket is empty.</p>' : basket.map(i => {
    const p = byId(i.id);
    return `<div class="cart-row"><img src="assets/products/${p.image}" alt=""><div><b>${esc(p.name)}</b><small>${priceText(p)}${p.price>0?' each':''}</small>
      <div class="qty"><button type="button" data-q="-1" data-id="${p.id}" aria-label="Less">−</button><span>${i.qty}</span><button type="button" data-q="1" data-id="${p.id}" aria-label="More">+</button><button type="button" class="rm" data-q="-999" data-id="${p.id}">Remove</button></div></div></div>`;
  }).join('');
  const total = basket.reduce((s, i) => s + byId(i.id).price * i.qty, 0);
  const hasQuote = basket.some(i => byId(i.id).price === 0);
  $('cart-total-row').hidden = empty;
  $('cart-total').textContent = money(total) + (hasQuote ? ' + quote items' : '');
  $('checkout-form').hidden = empty;
}
function openCart() { $('cart-drawer').classList.add('open'); $('cart-drawer').setAttribute('aria-hidden','false'); $('drawer-backdrop').hidden = false; }
function closeCart() { $('cart-drawer').classList.remove('open'); $('cart-drawer').setAttribute('aria-hidden','true'); $('drawer-backdrop').hidden = true; }
$('open-cart').addEventListener('click', openCart);
$('close-cart').addEventListener('click', closeCart);
$('drawer-backdrop').addEventListener('click', closeCart);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });
$('cart-items').addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (b) changeQty(b.dataset.id, Number(b.dataset.q)); });

/* ---------- WhatsApp ---------- */
const waLink = m => `https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent(m)}`;
$('checkout-form').addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const lines = basket.map(i => { const p = byId(i.id); return `• ${i.qty} x ${p.name} — ${p.price>0 ? money(p.price*i.qty) : 'quote needed'}`; });
  const total = basket.reduce((s, i) => s + byId(i.id).price * i.qty, 0);
  const ref = 'KC' + Date.now().toString().slice(-6);
  const msg = `🛒 NEW ORDER ${ref}\n\n${lines.join('\n')}\n\nTotal: ${money(total)}${basket.some(i=>byId(i.id).price===0)?' + quote items':''}\n\nName: ${d.get('name')}\nPhone: ${d.get('phone')}\nDelivery: ${d.get('address')}\nPayment: ${d.get('payment')}${d.get('notes')?'\nNotes: '+d.get('notes'):''}\n\nPlease confirm availability and delivery fee.`;
  window.open(waLink(msg), '_blank', 'noopener');
});
$('quote-form').addEventListener('submit', e => {
  e.preventDefault(); const d = new FormData(e.target);
  window.open(waLink(`Hello KAVPS LTD, I would like a custom furniture quote.\nName: ${d.get('name')}\nPhone: ${d.get('phone')}\nRequest: ${d.get('details')}`), '_blank', 'noopener');
});
$('contact-whatsapp').href = waLink('Hello KAVPS LTD, I would like to enquire about your furniture.');
$('contact-whatsapp').target = '_blank'; $('contact-whatsapp').rel = 'noopener';

/* ---------- Product catalogue ---------- */
const grid = $('product-grid');
$('filter').insertAdjacentHTML('beforeend', CATEGORIES.map(c => `<option>${c}</option>`).join(''));
function stockBadge(p) {
  if (p.stock === null) return '';
  if (p.stock === 0) return '<span class="badge out">Out of stock</span>';
  if (p.stock <= 3) return `<span class="badge low">Only ${p.stock} left</span>`;
  return '<span class="badge">In stock</span>';
}
function renderProducts() {
  const q = $('search').value.toLowerCase(), f = $('filter').value;
  const list = PRODUCTS.filter(p => (f === 'All' || p.category === f) && (p.name + ' ' + p.category + ' ' + p.type + ' ' + p.desc).toLowerCase().includes(q));
  grid.innerHTML = list.map(p => `<article class="product"><div class="product-img"><img src="assets/products/${p.image}" alt="${esc(p.name)}" loading="lazy">${stockBadge(p)}</div>
    <div class="product-info"><span class="product-tag">${p.type}</span><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p><div class="price">${priceText(p)}</div>
    <button class="btn navy" data-product="${p.id}" ${p.stock === 0 ? 'disabled' : ''}>${p.stock === 0 ? 'Out of stock' : 'Add to Basket'}</button></div></article>`).join('') || '<p>No products found. Try another search.</p>';
}
grid.addEventListener('click', e => { const b = e.target.closest('[data-product]'); if (b) addToBasket(b.dataset.product); });
$('search').addEventListener('input', renderProducts);
$('filter').addEventListener('change', renderProducts);
document.querySelectorAll('.categories a[data-filter]').forEach(a => a.addEventListener('click', () => { $('filter').value = a.dataset.filter; renderProducts(); }));

/* ---------- Menu + footer ---------- */
const menu = document.querySelector('.menu-toggle');
menu.addEventListener('click', () => { const nav = document.querySelector('.nav'); nav.classList.toggle('open'); menu.setAttribute('aria-expanded', nav.classList.contains('open')); });
$('year').textContent = new Date().getFullYear();
renderProducts(); renderBasket();
