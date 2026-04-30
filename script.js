// ============================================================
// script.js - Main JavaScript for ShopNow eCommerce
// ============================================================

// ========================
// CART MANAGEMENT
// ========================
const Cart = {
  get() {
    return JSON.parse(localStorage.getItem('shopnow_cart') || '[]');
  },
  save(cart) {
    localStorage.setItem('shopnow_cart', JSON.stringify(cart));
    Cart.updateBadge();
  },
  add(productId, quantity = 1, options = {}) {
    const cart = Cart.get();
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const existingIdx = cart.findIndex(
      item => item.id === productId &&
        item.selectedColor === (options.color || '') &&
        item.selectedSize === (options.size || '')
    );

    if (existingIdx > -1) {
      cart[existingIdx].quantity += quantity;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        quantity,
        selectedColor: options.color || (product.colors && product.colors[0]) || '',
        selectedSize: options.size || (product.sizes && product.sizes[0]) || '',
        brand: product.brand,
      });
    }
    Cart.save(cart);
    Toast.show(`"${product.name}" added to cart!`, 'success');
  },
  remove(productId, color, size) {
    const cart = Cart.get().filter(
      item => !(item.id === productId && item.selectedColor === color && item.selectedSize === size)
    );
    Cart.save(cart);
  },
  updateQty(productId, color, size, qty) {
    const cart = Cart.get();
    const idx = cart.findIndex(
      item => item.id === productId && item.selectedColor === color && item.selectedSize === size
    );
    if (idx > -1) {
      if (qty <= 0) {
        cart.splice(idx, 1);
      } else {
        cart[idx].quantity = qty;
      }
    }
    Cart.save(cart);
  },
  getTotal() {
    return Cart.get().reduce((sum, item) => sum + item.price * item.quantity, 0);
  },
  getCount() {
    return Cart.get().reduce((sum, item) => sum + item.quantity, 0);
  },
  clear() {
    localStorage.removeItem('shopnow_cart');
    Cart.updateBadge();
  },
  updateBadge() {
    const badge = document.getElementById('cart-badge');
    if (badge) {
      const count = Cart.getCount();
      badge.textContent = count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    }
  }
};

// ========================
// WISHLIST MANAGEMENT
// ========================
const Wishlist = {
  get() {
    return JSON.parse(localStorage.getItem('shopnow_wishlist') || '[]');
  },
  save(list) {
    localStorage.setItem('shopnow_wishlist', JSON.stringify(list));
    Wishlist.updateBadge();
  },
  toggle(productId) {
    const list = Wishlist.get();
    const idx = list.indexOf(productId);
    if (idx > -1) {
      list.splice(idx, 1);
      Toast.show('Removed from wishlist', 'info');
    } else {
      list.push(productId);
      Toast.show('Added to wishlist!', 'success');
    }
    Wishlist.save(list);
    return idx === -1; // true if added
  },
  has(productId) {
    return Wishlist.get().includes(productId);
  },
  updateBadge() {
    const badge = document.getElementById('wishlist-badge');
    if (badge) {
      const count = Wishlist.get().length;
      badge.textContent = count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    }
  }
};

// ========================
// TOAST NOTIFICATIONS
// ========================
const Toast = {
  show(message, type = 'success', duration = 3000) {
    const container = document.getElementById('toast-container') || Toast.createContainer();
    const toast = document.createElement('div');
    const icons = { success: '✓', error: '✕', info: 'ℹ', warning: '⚠' };
    const colors = {
      success: 'bg-green-500',
      error: 'bg-red-500',
      info: 'bg-blue-500',
      warning: 'bg-yellow-500'
    };
    toast.className = `flex items-center gap-3 ${colors[type]} text-white px-4 py-3 rounded-lg shadow-lg transform translate-x-full transition-transform duration-300 max-w-xs`;
    toast.innerHTML = `
      <span class="flex-shrink-0 w-5 h-5 flex items-center justify-center bg-white/20 rounded-full text-xs font-bold">${icons[type]}</span>
      <span class="text-sm font-medium">${message}</span>
    `;
    container.appendChild(toast);
    setTimeout(() => toast.classList.remove('translate-x-full'), 10);
    setTimeout(() => {
      toast.classList.add('translate-x-full');
      setTimeout(() => toast.remove(), 300);
    }, duration);
  },
  createContainer() {
    const container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'fixed bottom-6 right-6 z-[9999] flex flex-col gap-2';
    document.body.appendChild(container);
    return container;
  }
};

// ========================
// DARK MODE
// ========================
const DarkMode = {
  init() {
    const saved = localStorage.getItem('shopnow_darkmode');
    if (saved === 'true' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    }
    DarkMode.updateIcon();
  },
  toggle() {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('shopnow_darkmode', isDark);
    DarkMode.updateIcon();
  },
  updateIcon() {
    const btn = document.getElementById('dark-mode-toggle');
    if (!btn) return;
    const isDark = document.documentElement.classList.contains('dark');
    btn.innerHTML = isDark
      ? `<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"/></svg>`
      : `<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.706a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clip-rule="evenodd"/></svg>`;
  }
};

// ========================
// SEARCH
// ========================
const Search = {
  query: '',
  results: [],
  perform(query) {
    Search.query = query.toLowerCase().trim();
    if (!Search.query) return [];
    Search.results = PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(Search.query) ||
      p.category.toLowerCase().includes(Search.query) ||
      p.brand.toLowerCase().includes(Search.query) ||
      p.description.toLowerCase().includes(Search.query)
    );
    return Search.results;
  }
};

// ========================
// PRODUCT HELPERS
// ========================
function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let stars = '';
  for (let i = 0; i < 5; i++) {
    if (i < full) stars += '<span class="text-yellow-400">★</span>';
    else if (i === full && half) stars += '<span class="text-yellow-400">½</span>';
    else stars += '<span class="text-gray-300">★</span>';
  }
  return stars;
}

function formatPrice(price) {
  return '₹' + price.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function createProductCard(product) {
  const isWishlisted = Wishlist.has(product.id);
  return `
    <div class="product-card group bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 dark:border-gray-700 flex flex-col">
      <div class="relative overflow-hidden">
        <a href="product-detail.html?id=${product.id}">
          <img src="${product.images[0]}" alt="${product.name}" 
               class="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500" 
               loading="lazy" onerror="this.src='https://via.placeholder.com/400x300?text=Product'">
        </a>
        ${product.badge ? `<span class="absolute top-3 left-3 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full">${product.badge}</span>` : ''}
        ${product.discount > 0 ? `<span class="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">-${product.discount}%</span>` : ''}
        <button onclick="toggleWishlist(${product.id}, this)" 
                class="absolute bottom-3 right-3 w-9 h-9 bg-white dark:bg-gray-700 rounded-full shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-110 ${isWishlisted ? 'text-red-500' : 'text-gray-400 hover:text-red-500'}">
          <svg class="w-4 h-4" fill="${isWishlisted ? 'currentColor' : 'none'}" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
          </svg>
        </button>
      </div>
      <div class="p-4 flex flex-col flex-1">
        <p class="text-xs text-indigo-600 dark:text-indigo-400 font-medium mb-1 capitalize">${product.brand}</p>
        <a href="product-detail.html?id=${product.id}" class="text-gray-800 dark:text-white font-semibold text-sm leading-snug hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors line-clamp-2 mb-2">${product.name}</a>
        <div class="flex items-center gap-1 mb-2">
          <div class="flex text-sm">${renderStars(product.rating)}</div>
          <span class="text-xs text-gray-500 dark:text-gray-400">(${product.reviews.toLocaleString()})</span>
        </div>
        <div class="flex items-center gap-2 mb-3 mt-auto">
          <span class="text-lg font-bold text-gray-900 dark:text-white">${formatPrice(product.price)}</span>
          ${product.originalPrice > product.price ? `<span class="text-sm text-gray-400 line-through">${formatPrice(product.originalPrice)}</span>` : ''}
        </div>
        <button onclick="addToCartFromCard(${product.id})" 
                class="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold py-2.5 px-4 rounded-xl transition-all duration-200 hover:shadow-lg active:scale-95 flex items-center justify-center gap-2">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
          </svg>
          Add to Cart
        </button>
      </div>
    </div>
  `;
}

function addToCartFromCard(productId) {
  Cart.add(productId);
}

function toggleWishlist(productId, btn) {
  const added = Wishlist.toggle(productId);
  const svg = btn.querySelector('svg');
  if (added) {
    btn.classList.add('text-red-500');
    btn.classList.remove('text-gray-400');
    svg.setAttribute('fill', 'currentColor');
  } else {
    btn.classList.remove('text-red-500');
    btn.classList.add('text-gray-400');
    svg.setAttribute('fill', 'none');
  }
}

// ========================
// NAV / MOBILE MENU
// ========================
function initNav() {
  // Mobile menu toggle
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  // Search toggle on mobile
  const searchToggle = document.getElementById('search-toggle');
  const searchBar = document.getElementById('search-bar-mobile');
  if (searchToggle && searchBar) {
    searchToggle.addEventListener('click', () => {
      searchBar.classList.toggle('hidden');
    });
  }

  // Live search
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');
  if (searchInput && searchResults) {
    searchInput.addEventListener('input', (e) => {
      const q = e.target.value;
      if (!q.trim()) { searchResults.classList.add('hidden'); return; }
      const results = Search.perform(q);
      if (results.length === 0) {
        searchResults.innerHTML = `<div class="p-4 text-gray-500 text-sm">No products found for "${q}"</div>`;
      } else {
        searchResults.innerHTML = results.slice(0, 5).map(p => `
          <a href="product-detail.html?id=${p.id}" class="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <img src="${p.images[0]}" alt="${p.name}" class="w-10 h-10 object-cover rounded-lg">
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium text-gray-900 dark:text-white truncate">${p.name}</p>
              <p class="text-xs text-indigo-600 font-semibold">${formatPrice(p.price)}</p>
            </div>
          </a>
        `).join('');
      }
      searchResults.classList.remove('hidden');
    });

    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const q = searchInput.value.trim();
        if (q) window.location.href = `products.html?search=${encodeURIComponent(q)}`;
      }
    });

    document.addEventListener('click', (e) => {
      if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
        searchResults.classList.add('hidden');
      }
    });
  }

  // Dark mode toggle
  const darkBtn = document.getElementById('dark-mode-toggle');
  if (darkBtn) {
    darkBtn.addEventListener('click', DarkMode.toggle);
  }

  // Highlight active nav link
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('[data-nav-link]').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('text-indigo-600', 'dark:text-indigo-400', 'font-semibold');
    }
  });
}

// ========================
// COMMON INIT
// ========================
document.addEventListener('DOMContentLoaded', () => {
  DarkMode.init();
  Cart.updateBadge();
  Wishlist.updateBadge();
});
