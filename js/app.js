// ===========================
// RENDER MENU
// ===========================
function renderMenu(cat = 'all') {
  const grid = document.getElementById('menu-grid');
  const filtered = cat === 'all' ? menuItems : menuItems.filter(i => i.category === cat);
  grid.innerHTML = filtered.map(item => `
    <div class="menu-card bg-white rounded-xl sm:rounded-2xl overflow-hidden border border-gray-100 shadow-sm flex flex-col" data-category="${item.category}">
      <div class="relative overflow-hidden aspect-[4/3]">
        ${item.image
          ? `<img src="${item.image}" alt="${item.name}" class="w-full h-full object-contain bg-white" />`
          : `<div class="w-full h-full bg-gradient-to-br from-flame-50 to-orange-50 flex items-center justify-center">
               <span class="text-4xl sm:text-6xl" style="filter:drop-shadow(0 4px 8px rgba(0,0,0,0.1))">${item.emoji}</span>
             </div>`
        }
        ${item.popular ? '<div class="absolute top-1.5 left-1.5 bg-ember-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">⭐ Popular</div>' : ''}
      </div>
      <div class="p-2 sm:p-4 flex flex-col flex-1">
        <h3 class="font-display font-semibold text-gray-900 text-xs sm:text-sm leading-snug">${item.name}</h3>
        <p class="hidden sm:block text-gray-400 text-xs mt-1 mb-3 flex-1 leading-relaxed">${item.desc}</p>
        <div class="flex items-center justify-between mt-2 sm:mt-auto">
          <span class="font-display font-bold text-flame-600 text-xs sm:text-sm">${formatRp(item.price)}</span>
          <button onclick="addToCart(${item.id})" class="bg-flame-500 hover:bg-flame-600 active:scale-95 text-white text-[10px] sm:text-xs font-bold px-2 py-1.5 sm:px-3 sm:py-2 rounded-lg sm:rounded-xl transition-all flex items-center gap-0.5 sm:gap-1">
            <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4"/></svg>
            <span class="hidden sm:inline">Add</span>
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

// ===========================
// CATEGORY FILTER
// ===========================
function filterCategory(cat) {
  document.querySelectorAll('.cat-btn').forEach(btn => {
    if (btn.dataset.cat === cat) {
      btn.className = 'cat-btn active px-5 py-2 rounded-full text-sm font-semibold transition-all bg-flame-500 text-white shadow-md';
    } else {
      btn.className = 'cat-btn px-5 py-2 rounded-full text-sm font-semibold transition-all bg-white border border-gray-200 text-gray-600 hover:border-flame-400 hover:text-flame-500';
    }
  });
  renderMenu(cat);
}

// ===========================
// INIT
// ===========================
renderMenu();
updateCartUI();
