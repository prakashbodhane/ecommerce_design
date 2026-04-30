// ============================================================
// components.js - Reusable HTML components (header, footer)
// ============================================================

function getHeader(activePage = '') {
  return `
  <!-- ===== HEADER ===== -->
  <header class="sticky top-0 z-50 bg-white dark:bg-gray-900 shadow-md transition-colors duration-200">
    <!-- Top bar -->
    <div class="bg-indigo-700 dark:bg-indigo-900 text-white text-xs py-1.5 text-center">
      <svg class="w-3.5 h-3.5 inline-block mr-1 text-yellow-300" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z"/></svg> Free shipping on orders over ₹50 | Use code <strong>SHOP20</strong> for 20% off!
    </div>
    <!-- Main header -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center gap-4 h-16">
        <!-- Logo -->
        <a href="index.html" class="flex items-center gap-2 flex-shrink-0">
          <div class="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center">
            <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
            </svg>
          </div>
          <span class="text-xl font-extrabold text-indigo-600 dark:text-indigo-400 hidden sm:block">ShopNow</span>
        </a>

        <!-- Search bar -->
        <div class="flex-1 relative hidden md:block" id="search-bar-desktop">
          <div class="relative">
            <input id="search-input" type="text" placeholder="Search products, brands, categories…"
              class="w-full pl-4 pr-12 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm transition-all">
            <button onclick="if(document.getElementById('search-input').value) window.location.href='products.html?search='+encodeURIComponent(document.getElementById('search-input').value)" 
              class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-indigo-600 transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
            </button>
          </div>
          <!-- Search Results Dropdown -->
          <div id="search-results" class="hidden absolute top-full left-0 right-0 mt-1 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden z-50 max-h-80 overflow-y-auto"></div>
        </div>

        <!-- Right actions -->
        <div class="flex items-center gap-1 sm:gap-2 ml-auto md:ml-0">
          <!-- Mobile search -->
          <button id="search-toggle" class="md:hidden p-2 text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
          </button>
          <!-- Dark mode -->
          <button id="dark-mode-toggle" class="p-2 text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all" title="Toggle dark mode"></button>
          <!-- Wishlist -->
          <a href="account.html" class="relative p-2 text-gray-600 dark:text-gray-300 hover:text-red-500 dark:hover:text-red-400 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all" title="Wishlist">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
            </svg>
            <span id="wishlist-badge" class="hidden absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs font-bold rounded-full items-center justify-center"></span>
          </a>
          <!-- Cart -->
          <a href="cart.html" class="relative p-2 text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all" title="Cart">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
            </svg>
            <span id="cart-badge" class="hidden absolute -top-1 -right-1 w-4 h-4 bg-indigo-600 text-white text-xs font-bold rounded-full items-center justify-center"></span>
          </a>
          <!-- User -->
          <a href="account.html" class="p-2 text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all" title="Account">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
            </svg>
          </a>
          <!-- Mobile menu -->
          <button id="mobile-menu-btn" class="md:hidden p-2 text-gray-600 dark:text-gray-300 hover:text-indigo-600 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Nav links (desktop) -->
    <nav class="hidden md:block border-t border-gray-100 dark:border-gray-700">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center gap-6 h-10 text-sm">
          <a href="index.html" data-nav-link class="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition-colors">Home</a>
          <a href="products.html" data-nav-link class="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition-colors">All Products</a>
          <a href="products.html?category=electronics" data-nav-link class="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition-colors">Electronics</a>
          <a href="products.html?category=fashion" data-nav-link class="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition-colors">Fashion</a>
          <a href="products.html?category=home" data-nav-link class="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition-colors">Home & Living</a>
          <a href="products.html?category=sports" data-nav-link class="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition-colors">Sports</a>
          <a href="products.html?category=beauty" data-nav-link class="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition-colors">Beauty</a>
          <span class="ml-auto text-xs text-gray-400 flex items-center gap-1">
            <svg class="w-3.5 h-3.5 text-green-500" fill="currentColor" viewBox="0 0 20 20"><circle cx="10" cy="10" r="10"/></svg>
            Free returns on all orders
          </span>
        </div>
      </div>
    </nav>

    <!-- Mobile search bar -->
    <div class="md:hidden hidden px-4 pb-3 border-t border-gray-100 dark:border-gray-700" id="search-bar-mobile">
      <div class="relative mt-3">
        <input type="text" placeholder="Search products…"
          class="w-full pl-4 pr-10 py-2.5 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white">
        <svg class="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
        </svg>
      </div>
    </div>

    <!-- Mobile menu -->
    <div id="mobile-menu" class="hidden md:hidden border-t border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-900">
      <div class="px-4 py-3 flex flex-col gap-1">
        <a href="index.html" class="py-2 px-3 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-800 rounded-lg transition-colors">Home</a>
        <a href="products.html" class="py-2 px-3 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-800 rounded-lg transition-colors">All Products</a>
        <a href="products.html?category=electronics" class="py-2 px-3 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-800 rounded-lg transition-colors">Electronics</a>
        <a href="products.html?category=fashion" class="py-2 px-3 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-800 rounded-lg transition-colors">Fashion</a>
        <a href="products.html?category=home" class="py-2 px-3 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-800 rounded-lg transition-colors">Home & Living</a>
        <a href="products.html?category=sports" class="py-2 px-3 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-800 rounded-lg transition-colors">Sports</a>
        <a href="products.html?category=beauty" class="py-2 px-3 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-800 rounded-lg transition-colors">Beauty</a>
        <a href="cart.html" class="py-2 px-3 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-800 rounded-lg transition-colors flex items-center gap-2"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/></svg> Cart</a>
        <a href="account.html" class="py-2 px-3 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-gray-800 rounded-lg transition-colors flex items-center gap-2"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg> Account</a>
      </div>
    </div>
  </header>
  <!-- Mobile search toggle logic -->
  <script>
    document.getElementById('search-toggle')?.addEventListener('click', () => {
      document.getElementById('search-bar-mobile')?.classList.toggle('hidden');
    });
  </script>
  `;
}

function getFooter() {
  return `
  <!-- ===== FOOTER ===== -->
  <footer class="bg-gray-900 dark:bg-gray-950 text-gray-300 mt-16">
    <!-- Main footer -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
        <!-- Brand -->
        <div class="lg:col-span-2">
          <a href="index.html" class="flex items-center gap-2 mb-4">
            <div class="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center">
              <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
              </svg>
            </div>
            <span class="text-xl font-extrabold text-white">ShopNow</span>
          </a>
          <p class="text-sm text-gray-400 mb-4 max-w-xs">Your one-stop destination for premium products at unbeatable prices. Shop with confidence.</p>
          <div class="flex gap-3">
            <a href="#" class="w-9 h-9 bg-gray-800 hover:bg-indigo-600 rounded-lg flex items-center justify-center transition-colors" aria-label="Facebook">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
            </a>
            <a href="#" class="w-9 h-9 bg-gray-800 hover:bg-indigo-600 rounded-lg flex items-center justify-center transition-colors" aria-label="Twitter">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg>
            </a>
            <a href="#" class="w-9 h-9 bg-gray-800 hover:bg-indigo-600 rounded-lg flex items-center justify-center transition-colors" aria-label="Instagram">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke-width="2"/><path stroke-width="2" d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke-width="2"/></svg>
            </a>
            <a href="#" class="w-9 h-9 bg-gray-800 hover:bg-indigo-600 rounded-lg flex items-center justify-center transition-colors" aria-label="YouTube">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.4a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58z"/><polygon fill="white" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/></svg>
            </a>
          </div>
        </div>

        <!-- Shop -->
        <div>
          <h3 class="text-white font-semibold text-sm uppercase tracking-wider mb-4">Shop</h3>
          <ul class="space-y-2 text-sm">
            <li><a href="products.html?category=electronics" class="hover:text-indigo-400 transition-colors">Electronics</a></li>
            <li><a href="products.html?category=fashion" class="hover:text-indigo-400 transition-colors">Fashion</a></li>
            <li><a href="products.html?category=home" class="hover:text-indigo-400 transition-colors">Home & Living</a></li>
            <li><a href="products.html?category=sports" class="hover:text-indigo-400 transition-colors">Sports</a></li>
            <li><a href="products.html?category=beauty" class="hover:text-indigo-400 transition-colors">Beauty</a></li>
            <li><a href="products.html?category=books" class="hover:text-indigo-400 transition-colors">Books</a></li>
          </ul>
        </div>

        <!-- Help -->
        <div>
          <h3 class="text-white font-semibold text-sm uppercase tracking-wider mb-4">Help</h3>
          <ul class="space-y-2 text-sm">
            <li><a href="#" class="hover:text-indigo-400 transition-colors">Track Order</a></li>
            <li><a href="#" class="hover:text-indigo-400 transition-colors">Returns & Exchanges</a></li>
            <li><a href="#" class="hover:text-indigo-400 transition-colors">Shipping Info</a></li>
            <li><a href="#" class="hover:text-indigo-400 transition-colors">Size Guide</a></li>
            <li><a href="#" class="hover:text-indigo-400 transition-colors">FAQs</a></li>
            <li><a href="#" class="hover:text-indigo-400 transition-colors">Contact Us</a></li>
          </ul>
        </div>

        <!-- Contact -->
        <div>
          <h3 class="text-white font-semibold text-sm uppercase tracking-wider mb-4">Contact</h3>
          <ul class="space-y-3 text-sm">
            <li class="flex items-start gap-2">
              <svg class="w-4 h-4 mt-0.5 flex-shrink-0 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              <span>123 Commerce St, San Francisco, CA 94102</span>
            </li>
            <li class="flex items-center gap-2">
              <svg class="w-4 h-4 flex-shrink-0 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
              <a href="tel:+18005550100" class="hover:text-indigo-400 transition-colors">+1 (800) 555-0100</a>
            </li>
            <li class="flex items-center gap-2">
              <svg class="w-4 h-4 flex-shrink-0 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
              <a href="mailto:support@shopnow.com" class="hover:text-indigo-400 transition-colors">support@shopnow.com</a>
            </li>
          </ul>
          <!-- Newsletter -->
          <div class="mt-5">
            <p class="text-xs text-gray-400 mb-2">Subscribe for deals & news</p>
            <div class="flex gap-2">
              <input type="email" placeholder="Your email" class="flex-1 min-w-0 px-3 py-2 text-xs bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-indigo-500">
              <button onclick="Toast.show('Subscribed successfully!','success')" class="px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg transition-colors">Go</button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- Trust badges -->
    <div class="border-t border-gray-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center flex-shrink-0">
              <svg class="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"/></svg>
            </div>
            <div><p class="text-white text-xs font-semibold">Free Shipping</p><p class="text-gray-500 text-xs">Orders over ₹50</p></div>
          </div>
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center flex-shrink-0">
              <svg class="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
            </div>
            <div><p class="text-white text-xs font-semibold">Secure Payment</p><p class="text-gray-500 text-xs">100% protected</p></div>
          </div>
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center flex-shrink-0">
              <svg class="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
            </div>
            <div><p class="text-white text-xs font-semibold">Easy Returns</p><p class="text-gray-500 text-xs">30-day policy</p></div>
          </div>
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center flex-shrink-0">
              <svg class="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
            </div>
            <div><p class="text-white text-xs font-semibold">24/7 Support</p><p class="text-gray-500 text-xs">Always here to help</p></div>
          </div>
        </div>
      </div>
    </div>
    <!-- Bottom bar -->
    <div class="border-t border-gray-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
        <p>© 2026 ShopNow. All rights reserved. &nbsp;·&nbsp; Designed &amp; Built by <span class="text-gray-300 font-medium">Prakash Bodhane</span></p>
        <div class="flex gap-4">
          <a href="#" onclick="event.preventDefault();openLegalModal('privacy')" class="hover:text-gray-300 transition-colors">Privacy Policy</a>
          <a href="#" onclick="event.preventDefault();openLegalModal('terms')" class="hover:text-gray-300 transition-colors">Terms of Service</a>
          <a href="#" class="hover:text-gray-300 transition-colors">Cookie Policy</a>
        </div>
        <div class="flex items-center gap-2">
          <!-- Mastercard SVG -->
          <svg class="h-5 w-auto opacity-80" viewBox="0 0 50 30" xmlns="http://www.w3.org/2000/svg" aria-label="Mastercard">
            <circle cx="18" cy="15" r="10" fill="#EB001B"/>
            <circle cx="32" cy="15" r="10" fill="#F79E1B"/>
            <path d="M25 7.86 A10 10 0 0 1 25 22.14 A10 10 0 0 1 25 7.86Z" fill="#FF5F00"/>
          </svg>
          <!-- Visa SVG -->
          <svg class="h-4 w-auto opacity-80" viewBox="0 0 60 22" xmlns="http://www.w3.org/2000/svg" aria-label="Visa">
            <rect width="60" height="22" rx="3" fill="#1A1F71"/>
            <text x="8" y="16" font-family="Arial,Helvetica,sans-serif" font-size="14" font-weight="900" fill="white" letter-spacing="1">VISA</text>
          </svg>
          <!-- PayPal SVG -->
          <svg class="h-5 w-auto opacity-80" viewBox="0 0 72 22" xmlns="http://www.w3.org/2000/svg" aria-label="PayPal">
            <rect width="72" height="22" rx="3" fill="#fafafa" stroke="#d1d5db" stroke-width="1"/>
            <text x="6" y="16" font-family="Arial,Helvetica,sans-serif" font-size="13" font-weight="900" fill="#003087">Pay</text>
            <text x="33" y="16" font-family="Arial,Helvetica,sans-serif" font-size="13" font-weight="900" fill="#009CDE">Pal</text>
          </svg>
        </div>
      </div>
    </div>
  </footer>

  <!-- ===== TERMS & PRIVACY MODALS ===== -->
  <!-- Terms of Service Modal -->
  <div id="modal-terms" class="fixed inset-0 z-[999] flex items-center justify-center p-4 hidden" role="dialog" aria-modal="true" aria-labelledby="modal-terms-title">
    <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" onclick="closeLegalModal('terms')"></div>
    <div class="relative bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[85vh] flex flex-col">
      <div class="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex-shrink-0">
        <h2 id="modal-terms-title" class="text-xl font-bold text-gray-900 dark:text-white">Terms of Service</h2>
        <button onclick="closeLegalModal('terms')" class="w-8 h-8 flex items-center justify-center rounded-full text-gray-500 hover:text-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 dark:hover:text-white transition-colors">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>
      <div class="overflow-y-auto px-6 py-5 text-sm text-gray-600 dark:text-gray-400 space-y-5 leading-relaxed">
        <p class="text-xs text-gray-400 dark:text-gray-500">Last updated: April 30, 2026</p>

        <section>
          <h3 class="font-semibold text-gray-800 dark:text-gray-200 mb-1">1. Acceptance of Terms</h3>
          <p>By accessing or using ShopNow, you agree to be bound by these Terms of Service and all applicable laws and regulations of India. If you do not agree, please discontinue use of our platform immediately.</p>
        </section>

        <section>
          <h3 class="font-semibold text-gray-800 dark:text-gray-200 mb-1">2. Use of the Platform</h3>
          <p>You must be at least 18 years of age to place an order. You agree not to use the platform for any unlawful purpose, to transmit harmful content, or to interfere with the platform's operations.</p>
        </section>

        <section>
          <h3 class="font-semibold text-gray-800 dark:text-gray-200 mb-1">3. Orders & Payments</h3>
          <p>All prices are listed in Indian Rupees (₹) inclusive of applicable GST. ShopNow reserves the right to cancel or refuse any order at its sole discretion. Payments are processed securely via SSL-encrypted gateways.</p>
        </section>

        <section>
          <h3 class="font-semibold text-gray-800 dark:text-gray-200 mb-1">4. Shipping & Delivery</h3>
          <p>We deliver across all states and union territories of India. Estimated delivery times are 3–5 business days for standard shipping. ShopNow is not responsible for delays caused by courier partners or natural events beyond our control.</p>
        </section>

        <section>
          <h3 class="font-semibold text-gray-800 dark:text-gray-200 mb-1">5. Returns & Refunds</h3>
          <p>You may return eligible products within 30 days of delivery. Refunds are credited to the original payment method within 5–7 business days after the return is received and inspected.</p>
        </section>

        <section>
          <h3 class="font-semibold text-gray-800 dark:text-gray-200 mb-1">6. Intellectual Property</h3>
          <p>All content on ShopNow — including logos, images, and text — is the property of ShopNow Pvt. Ltd. and protected under Indian copyright law. Unauthorized reproduction is prohibited.</p>
        </section>

        <section>
          <h3 class="font-semibold text-gray-800 dark:text-gray-200 mb-1">7. Limitation of Liability</h3>
          <p>ShopNow shall not be liable for any indirect, incidental, or consequential damages arising out of your use of the platform. Our total liability shall not exceed the value of the order in question.</p>
        </section>

        <section>
          <h3 class="font-semibold text-gray-800 dark:text-gray-200 mb-1">8. Governing Law</h3>
          <p>These terms shall be governed by and construed in accordance with the laws of India. Any disputes shall be subject to the exclusive jurisdiction of courts in Mumbai, Maharashtra.</p>
        </section>

        <section>
          <h3 class="font-semibold text-gray-800 dark:text-gray-200 mb-1">9. Contact Us</h3>
          <p>For any questions regarding these Terms, please contact us at <span class="text-indigo-600 dark:text-indigo-400">legal@shopnow.in</span> or call <span class="text-indigo-600 dark:text-indigo-400">1800-123-4567</span> (toll-free).</p>
        </section>
      </div>
      <div class="px-6 py-4 border-t border-gray-200 dark:border-gray-700 flex-shrink-0 flex justify-end">
        <button onclick="closeLegalModal('terms')" class="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-2.5 rounded-xl transition-colors active:scale-95">Close</button>
      </div>
    </div>
  </div>

  <!-- Privacy Policy Modal -->
  <div id="modal-privacy" class="fixed inset-0 z-[999] flex items-center justify-center p-4 hidden" role="dialog" aria-modal="true" aria-labelledby="modal-privacy-title">
    <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" onclick="closeLegalModal('privacy')"></div>
    <div class="relative bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[85vh] flex flex-col">
      <div class="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex-shrink-0">
        <h2 id="modal-privacy-title" class="text-xl font-bold text-gray-900 dark:text-white">Privacy Policy</h2>
        <button onclick="closeLegalModal('privacy')" class="w-8 h-8 flex items-center justify-center rounded-full text-gray-500 hover:text-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 dark:hover:text-white transition-colors">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>
      <div class="overflow-y-auto px-6 py-5 text-sm text-gray-600 dark:text-gray-400 space-y-5 leading-relaxed">
        <p class="text-xs text-gray-400 dark:text-gray-500">Last updated: April 30, 2026</p>

        <section>
          <h3 class="font-semibold text-gray-800 dark:text-gray-200 mb-1">1. Information We Collect</h3>
          <p>We collect personal information you provide when you register, place an order, or contact us — including your name, email address, phone number, delivery address, and payment details (stored in encrypted form).</p>
        </section>

        <section>
          <h3 class="font-semibold text-gray-800 dark:text-gray-200 mb-1">2. How We Use Your Information</h3>
          <p>Your data is used to process orders, send order confirmations and updates, provide customer support, personalize your shopping experience, and comply with applicable Indian laws including the IT Act, 2000.</p>
        </section>

        <section>
          <h3 class="font-semibold text-gray-800 dark:text-gray-200 mb-1">3. Data Sharing</h3>
          <p>We do not sell your personal data. We may share information with trusted third-party service providers (courier partners, payment gateways) strictly for order fulfillment. All partners are bound by confidentiality agreements.</p>
        </section>

        <section>
          <h3 class="font-semibold text-gray-800 dark:text-gray-200 mb-1">4. Cookies</h3>
          <p>ShopNow uses cookies to maintain your session, remember cart items, and analyze usage patterns. You may disable cookies in your browser settings, though some features may not function correctly.</p>
        </section>

        <section>
          <h3 class="font-semibold text-gray-800 dark:text-gray-200 mb-1">5. Data Security</h3>
          <p>We implement industry-standard security measures including SSL/TLS encryption, secure data storage, and access controls to protect your personal information from unauthorized access or disclosure.</p>
        </section>

        <section>
          <h3 class="font-semibold text-gray-800 dark:text-gray-200 mb-1">6. Your Rights</h3>
          <p>Under the Digital Personal Data Protection Act, 2023 (India), you have the right to access, correct, or request deletion of your personal data. Submit requests to <span class="text-indigo-600 dark:text-indigo-400">privacy@shopnow.in</span>.</p>
        </section>

        <section>
          <h3 class="font-semibold text-gray-800 dark:text-gray-200 mb-1">7. Data Retention</h3>
          <p>We retain your personal data for as long as your account is active or as required by law. Order records are retained for 7 years in compliance with Indian GST regulations.</p>
        </section>

        <section>
          <h3 class="font-semibold text-gray-800 dark:text-gray-200 mb-1">8. Children's Privacy</h3>
          <p>Our services are not directed at individuals under 18 years of age. We do not knowingly collect personal data from minors.</p>
        </section>

        <section>
          <h3 class="font-semibold text-gray-800 dark:text-gray-200 mb-1">9. Contact Us</h3>
          <p>For privacy-related queries, contact our Data Protection Officer at <span class="text-indigo-600 dark:text-indigo-400">privacy@shopnow.in</span> or write to us at ShopNow Pvt. Ltd., Bandra Kurla Complex, Mumbai – 400 051.</p>
        </section>
      </div>
      <div class="px-6 py-4 border-t border-gray-200 dark:border-gray-700 flex-shrink-0 flex justify-end">
        <button onclick="closeLegalModal('privacy')" class="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-2.5 rounded-xl transition-colors active:scale-95">Close</button>
      </div>
    </div>
  </div>
  `;
}

// ── Legal modal helpers (global, available on every page) ──────────────────
function openLegalModal(type) {
  const modal = document.getElementById('modal-' + type);
  if (!modal) return;
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  // trap focus on close button
  const firstBtn = modal.querySelector('button');
  if (firstBtn) firstBtn.focus();
}

function closeLegalModal(type) {
  const modal = document.getElementById('modal-' + type);
  if (!modal) return;
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

// Close on Escape key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeLegalModal('terms');
    closeLegalModal('privacy');
  }
});
