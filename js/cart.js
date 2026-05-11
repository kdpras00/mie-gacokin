// ===========================
// CART STATE (persisted via localStorage)
// ===========================
let cart = JSON.parse(localStorage.getItem('Mie Gacokin_cart') || '[]');

function saveCart() {
  localStorage.setItem('Mie Gacokin_cart', JSON.stringify(cart));
}

function formatRp(n) {
  return 'Rp' + n.toLocaleString('id-ID');
}

// ===========================
// CART LOGIC
// ===========================
function addToCart(id) {
  const item = menuItems.find(i => i.id === id);
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  updateCartUI();
  saveCart();
  showToast(`${item.emoji} ${item.name} added!`);

  // Bounce badge
  const badge = document.getElementById('cart-badge');
  badge.classList.add('animate-bounce-cart');
  setTimeout(() => badge.classList.remove('animate-bounce-cart'), 500);
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  updateCartUI();
  saveCart();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else { updateCartUI(); saveCart(); }
}

function clearCart() {
  cart = [];
  updateCartUI();
  saveCart();
}

function getCartTotal() {
  return cart.reduce((sum, i) => sum + i.price * i.qty, 0);
}

function getCartCount() {
  return cart.reduce((sum, i) => sum + i.qty, 0);
}

function updateCartUI() {
  const count = getCartCount();
  const total = getCartTotal();
  const subtotal = total;
  const delivery = subtotal >= 200000 ? 0 : 10000;
  const grandTotal = subtotal + delivery;

  // Badges
  ['cart-badge', 'cart-badge-float'].forEach(id => {
    const el = document.getElementById(id);
    if (count > 0) { el.textContent = count; el.classList.remove('hidden'); }
    else el.classList.add('hidden');
  });

  // Items
  const itemsEl = document.getElementById('cart-items');
  const emptyEl = document.getElementById('cart-empty');
  const footerEl = document.getElementById('cart-footer');

  if (cart.length === 0) {
    itemsEl.innerHTML = '';
    emptyEl.classList.remove('hidden');
    footerEl.classList.add('hidden');
    return;
  }

  emptyEl.classList.add('hidden');
  footerEl.classList.remove('hidden');

  itemsEl.innerHTML = cart.map(item => `
    <div class="flex items-center gap-3 bg-gray-50 rounded-2xl p-3 animate-pop">
      <span class="text-2xl">${item.emoji}</span>
      <div class="flex-1 min-w-0">
        <p class="font-semibold text-sm text-gray-800 truncate">${item.name}</p>
        <p class="text-flame-600 text-xs font-medium">${formatRp(item.price)}</p>
      </div>
      <div class="flex items-center gap-1.5">
        <button onclick="changeQty(${item.id}, -1)" class="w-7 h-7 rounded-lg bg-white border border-gray-200 text-gray-600 hover:border-flame-400 hover:text-flame-500 transition-colors flex items-center justify-center font-bold text-sm">−</button>
        <span class="w-6 text-center font-bold text-sm text-gray-900">${item.qty}</span>
        <button onclick="changeQty(${item.id}, 1)" class="w-7 h-7 rounded-lg bg-flame-500 text-white hover:bg-flame-600 transition-colors flex items-center justify-center font-bold text-sm">+</button>
      </div>
    </div>
  `).join('');

  document.getElementById('cart-subtotal').textContent = formatRp(subtotal);
  document.getElementById('delivery-fee').textContent = delivery === 0 ? 'Free 🎉' : formatRp(delivery);
  document.getElementById('delivery-fee').className = delivery === 0 ? 'text-green-600 font-medium' : 'text-gray-600';
  document.getElementById('cart-total').textContent = formatRp(grandTotal);
}

// ===========================
// WHATSAPP CHECKOUT
// ===========================
function checkoutWhatsApp() {
  if (cart.length === 0) { showToast('🛒 Cart is empty!', false); return; }

  const name = document.getElementById('order-name').value.trim();
  const address = document.getElementById('order-address').value.trim();
  if (!name) { showToast('⚠️ Please enter your name', false); document.getElementById('order-name').focus(); return; }
  if (!address) { showToast('⚠️ Please enter your address', false); document.getElementById('order-address').focus(); return; }

  const subtotal = getCartTotal();
  const delivery = subtotal >= 200000 ? 0 : 10000;
  const grandTotal = subtotal + delivery;

  let msg = `Halo MieGacokin! Saya mau pesan:%0A%0A`;
  msg += `📋 *DETAIL PESANAN*%0A`;
  msg += `━━━━━━━━━━━━━━%0A`;
  cart.forEach(item => {
    msg += `${item.qty}x ${item.name} — ${formatRp(item.price * item.qty)}%0A`;
  });
  msg += `━━━━━━━━━━━━━━%0A`;
  msg += `🧾 Subtotal: ${formatRp(subtotal)}%0A`;
  msg += `🚚 Ongkir: ${delivery === 0 ? 'GRATIS' : formatRp(delivery)}%0A`;
  msg += `💰 *Total: ${formatRp(grandTotal)}*%0A%0A`;
  msg += `👤 Nama: ${name}%0A`;
  msg += `📍 Alamat: ${address}%0A%0A`;
  msg += `NOTE : Jarak Lebih Dari 5Km Dikenakan Tambahan Biaya Ongkir 2500/Km%0A%0A`;
  msg += `Terima kasih! 🙏`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
  window.open(url, '_blank');
}
