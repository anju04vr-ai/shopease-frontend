/**
 * ShopEase - Core Application Logic
 * Shared cart, wishlist, user session, UI toast notifications,
 * and card rendering across all pages.
 */

// Storage Keys
const STORAGE_KEYS = {
  CART: 'shopease_cart',
  WISHLIST: 'shopease_wishlist',
  CURRENT_USER: 'shopease_current_user',
  USERS: 'shopease_registered_users',
  ORDERS: 'shopease_orders',
  PRODUCTS: 'shopease_products',
  CATEGORIES: 'shopease_categories',
  ADMIN_USER: 'shopease_admin_user',
  ADMIN_TOKEN: 'shopease_admin_token'
};

// ==========================================
// 1. CART MANAGEMENT (localStorage)
// ==========================================
function getCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CART);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Error reading cart from localStorage', e);
    return [];
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    updateNavBadges();
    if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
      window.dispatchEvent(new CustomEvent('shopease:cart-updated', { detail: cart }));
    }
  } catch (e) {
    console.error('Error saving cart to localStorage', e);
  }
}

function addToCart(productId, quantity = 1, showFeedback = true) {
  const numericId = parseInt(productId, 10);
  const product = typeof getProductById === 'function' ? getProductById(numericId) : null;
  if (!product) {
    showToast('Product Error', 'Product could not be found.', 'danger');
    return false;
  }

  const cart = getCart();
  const existing = cart.find(item => item.productId === numericId);

  if (existing) {
    existing.quantity += quantity;
    if (existing.quantity > product.stock) {
      existing.quantity = product.stock;
      showToast('Stock Limit', `Maximum available stock is ${product.stock} units.`, 'warning');
    } else if (showFeedback) {
      showToast('Cart Updated', `Updated "${product.name}" quantity to ${existing.quantity}.`, 'success');
    }
  } else {
    const qty = Math.min(quantity, product.stock);
    cart.push({ productId: numericId, quantity: qty });
    if (showFeedback) {
      showToast('Added to Cart!', `"${product.name}" has been added to your shopping cart.`, 'success');
    }
  }

  saveCart(cart);
  return true;
}

function updateCartQuantity(productId, quantity) {
  const numericId = parseInt(productId, 10);
  const product = typeof getProductById === 'function' ? getProductById(numericId) : null;
  let cart = getCart();

  if (quantity <= 0) {
    return removeFromCart(numericId);
  }

  const item = cart.find(i => i.productId === numericId);
  if (item) {
    item.quantity = product ? Math.min(quantity, product.stock) : quantity;
    saveCart(cart);
  }
  return cart;
}

function removeFromCart(productId) {
  const numericId = parseInt(productId, 10);
  let cart = getCart();
  const product = typeof getProductById === 'function' ? getProductById(numericId) : null;
  cart = cart.filter(item => item.productId !== numericId);
  saveCart(cart);
  if (product) {
    showToast('Removed', `"${product.name}" was removed from your cart.`, 'info');
  }
  return cart;
}

function clearCart() {
  saveCart([]);
}

function getCartCount() {
  const cart = getCart();
  return cart.reduce((total, item) => total + (item.quantity || 1), 0);
}

function getCartSubtotal() {
  const cart = getCart();
  return cart.reduce((total, item) => {
    const product = typeof getProductById === 'function' ? getProductById(item.productId) : null;
    return total + (product ? product.sellingPrice * item.quantity : 0);
  }, 0);
}

// ==========================================
// 2. WISHLIST MANAGEMENT (localStorage)
// ==========================================
function getWishlist() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.WISHLIST);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Error reading wishlist from localStorage', e);
    return [];
  }
}

function saveWishlist(list) {
  try {
    localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(list));
    updateNavBadges();
    if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
      window.dispatchEvent(new CustomEvent('shopease:wishlist-updated', { detail: list }));
    }
  } catch (e) {
    console.error('Error saving wishlist to localStorage', e);
  }
}

function isInWishlist(productId) {
  const numericId = parseInt(productId, 10);
  const list = getWishlist();
  return list.includes(numericId);
}

function toggleWishlist(productId, buttonElement = null) {
  const numericId = parseInt(productId, 10);
  const product = typeof getProductById === 'function' ? getProductById(numericId) : null;
  let list = getWishlist();

  if (list.includes(numericId)) {
    list = list.filter(id => id !== numericId);
    saveWishlist(list);
    if (product) {
      showToast('Wishlist', `Removed "${product.name}" from your wishlist.`, 'info');
    }
    if (buttonElement) {
      buttonElement.classList.remove('active');
      const icon = buttonElement.querySelector('i');
      if (icon) {
        icon.classList.remove('fa-solid');
        icon.classList.add('fa-regular');
      }
    }
    return false;
  } else {
    list.push(numericId);
    saveWishlist(list);
    if (product) {
      showToast('Wishlist', `Added "${product.name}" to your wishlist!`, 'success');
    }
    if (buttonElement) {
      buttonElement.classList.add('active');
      const icon = buttonElement.querySelector('i');
      if (icon) {
        icon.classList.remove('fa-regular');
        icon.classList.add('fa-solid');
      }
    }
    return true;
  }
}

function removeFromWishlist(productId) {
  const numericId = parseInt(productId, 10);
  let list = getWishlist();
  list = list.filter(id => id !== numericId);
  saveWishlist(list);
}

function getWishlistCount() {
  return getWishlist().length;
}

// ==========================================
// 3. USER AUTHENTICATION (Demonstration / localStorage)
// ==========================================
function getRegisteredUsers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.USERS);
    if (!raw) {
      // Seed default demo user & realistic initial users for administration
      const demoUsers = [
        {
          id: 1,
          name: "Alex Johnson",
          email: "alex@example.com",
          password: "password123",
          phone: "+1 (555) 019-2834",
          address: "742 Evergreen Terrace",
          city: "Springfield",
          state: "Oregon",
          pincode: "97477",
          status: "active",
          role: "customer",
          createdAt: "2026-09-15T10:30:00.000Z"
        },
        {
          id: 2,
          name: "Priya Sharma",
          email: "priya.sharma@example.in",
          password: "password123",
          phone: "+91 98201 55432",
          address: "Flat 402, Lotus Residency, Indiranagar",
          city: "Bengaluru",
          state: "Karnataka",
          pincode: "560038",
          status: "active",
          role: "customer",
          createdAt: "2026-10-02T14:15:00.000Z"
        },
        {
          id: 3,
          name: "Rahul Verma",
          email: "rahul.verma@example.in",
          password: "password123",
          phone: "+91 91234 56789",
          address: "B-12, Sector 62",
          city: "Noida",
          state: "Uttar Pradesh",
          pincode: "201301",
          status: "active",
          role: "customer",
          createdAt: "2026-10-18T09:45:00.000Z"
        },
        {
          id: 4,
          name: "Ananya Patel",
          email: "ananya.patel@example.in",
          password: "password123",
          phone: "+91 98450 11223",
          address: "18 Marine Drive",
          city: "Mumbai",
          state: "Maharashtra",
          pincode: "400020",
          status: "deactivated",
          role: "customer",
          createdAt: "2026-10-25T16:20:00.000Z"
        },
        {
          id: 5,
          name: "Vikram Malhotra",
          email: "vikram.m@example.in",
          password: "password123",
          phone: "+91 97112 33445",
          address: "Plot 88, Banjara Hills",
          city: "Hyderabad",
          state: "Telangana",
          pincode: "500034",
          status: "active",
          role: "customer",
          createdAt: "2026-11-05T11:10:00.000Z"
        }
      ];
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(demoUsers));
      return demoUsers;
    }
    const parsed = JSON.parse(raw);
    return parsed.map(u => ({
      ...u,
      status: u.status || 'active',
      role: u.role || 'customer'
    }));
  } catch (e) {
    return [];
  }
}

function getCurrentUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function loginUser(email, password) {
  const users = getRegisteredUsers();
  const normalizedEmail = (email || '').trim().toLowerCase();
  const found = users.find(u => u.email.toLowerCase() === normalizedEmail && u.password === password);

  if (found) {
    if (found.status === 'deactivated') {
      return { success: false, message: 'This account has been deactivated by the administrator.' };
    }
    const userSession = {
      id: found.id,
      name: found.name,
      email: found.email,
      phone: found.phone || '',
      address: found.address || '',
      city: found.city || '',
      state: found.state || '',
      pincode: found.pincode || '',
      status: found.status || 'active',
      role: found.role || 'customer',
      authRole: 'USER',
      loggedInAt: new Date().toISOString()
    };
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(userSession));
    updateAuthNav();
    return { success: true, user: userSession };
  } else {
    return { success: false, message: 'Invalid email address or password. Try alex@example.com / password123' };
  }
}

async function loginUserWithBackend(email, password) {
  const localResult = loginUser(email, password);
  if (!localResult.success) {
    return localResult;
  }

  const canUseServer = typeof window !== 'undefined' &&
    typeof fetch === 'function' &&
    (window.location.protocol === 'http:' || window.location.protocol === 'https:');

  if (canUseServer) {
    try {
      const response = await fetch('/api/auth/user/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({
          email,
          password,
          clientUser: localResult.user
        })
      });
      const data = await response.json();
      if (!response.ok || !data.success) {
        localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
        updateAuthNav();
        return { success: false, message: data.message || 'Authentication failed.' };
      }
    } catch (e) {
      // Keep local demo session if server is unreachable
    }
  }

  return localResult;
}

function registerUser(userData) {
  const users = getRegisteredUsers();
  const normalizedEmail = (userData.email || '').trim().toLowerCase();

  if (users.some(u => u.email.toLowerCase() === normalizedEmail)) {
    return { success: false, message: 'An account with this email already exists.' };
  }

  const newUser = {
    id: Date.now(),
    name: userData.name.trim(),
    email: normalizedEmail,
    password: userData.password,
    phone: userData.phone || '',
    address: userData.address || '',
    city: userData.city || '',
    state: userData.state || '',
    pincode: userData.pincode || '',
    status: 'active',
    role: 'customer',
    authRole: 'USER',
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));

  // Auto-login newly registered user
  const userSession = {
    id: newUser.id,
    name: newUser.name,
    email: newUser.email,
    phone: newUser.phone,
    address: newUser.address,
    city: newUser.city,
    state: newUser.state,
    pincode: newUser.pincode,
    status: 'active',
    role: 'customer',
    authRole: 'USER',
    loggedInAt: new Date().toISOString()
  };
  localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(userSession));
  updateAuthNav();

  return { success: true, user: userSession };
}

async function registerUserWithBackend(userData) {
  const localResult = registerUser(userData);
  if (!localResult.success) {
    return localResult;
  }

  const canUseServer = typeof window !== 'undefined' &&
    typeof fetch === 'function' &&
    (window.location.protocol === 'http:' || window.location.protocol === 'https:');

  if (canUseServer) {
    try {
      await fetch('/api/auth/user/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify(userData)
      });
    } catch (e) {
      // Non-fatal fallback for offline/file mode
    }
  }

  return localResult;
}

function logoutUser() {
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  const canUseServer = typeof window !== 'undefined' &&
    typeof fetch === 'function' &&
    (window.location.protocol === 'http:' || window.location.protocol === 'https:');
  if (canUseServer) {
    fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin', keepalive: true }).catch(() => {});
  }
  updateAuthNav();
  showToast('Logged Out', 'You have been safely logged out of ShopEase.', 'info');
  setTimeout(() => {
    window.location.reload();
  }, 600);
}

function getAdminSessionSafe() {
  try {
    const raw = localStorage.getItem('shopease_admin_session');
    if (!raw) return null;
    const session = JSON.parse(raw);
    if (!session) return null;
    if (session.authRole && session.authRole !== 'ADMIN') return null;
    if (session.expiresAt && new Date(session.expiresAt).getTime() < Date.now()) return null;
    return session;
  } catch (e) {
    return null;
  }
}

function logoutAdminFromStorefront() {
  localStorage.removeItem('shopease_admin_session');
  const canUseServer = typeof window !== 'undefined' &&
    typeof fetch === 'function' &&
    (window.location.protocol === 'http:' || window.location.protocol === 'https:');
  if (canUseServer) {
    fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin', keepalive: true }).catch(() => {});
  }
  updateAuthNav();
  showToast('Admin Signed Out', 'Administrator session ended safely.', 'info');
  setTimeout(() => {
    window.location.reload();
  }, 500);
}

// ==========================================
// 4. UI HELPERS & DYNAMIC BADGES
// ==========================================
function updateNavBadges() {
  const cartCount = getCartCount();
  const wishlistCount = getWishlistCount();

  document.querySelectorAll('.cart-count-badge').forEach(badge => {
    badge.textContent = cartCount;
    badge.style.display = cartCount > 0 ? 'inline-flex' : 'none';
  });

  document.querySelectorAll('.wishlist-count-badge').forEach(badge => {
    badge.textContent = wishlistCount;
    badge.style.display = wishlistCount > 0 ? 'inline-flex' : 'none';
  });
}

function updateAuthNav() {
  const user = getCurrentUser();
  const adminSession = getAdminSessionSafe();
  const authContainer = document.getElementById('navbar-auth-links');
  if (!authContainer) return;

  if (user) {
    authContainer.innerHTML = `
      <div class="dropdown">
        <button class="btn btn-outline-primary btn-sm dropdown-toggle d-flex align-items-center gap-2" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          <i class="fa-solid fa-circle-user fs-6"></i>
          <span class="d-none d-md-inline fw-semibold">${escapeHTML(user.name.split(' ')[0])}</span>
        </button>
        <ul class="dropdown-menu dropdown-menu-end shadow-sm">
          <li><h6 class="dropdown-header text-truncate" style="max-width: 220px;">${escapeHTML(user.email)}</h6></li>
          <li><a class="dropdown-item" href="cart.html"><i class="fa-solid fa-bag-shopping me-2 text-primary"></i>My Cart (${getCartCount()})</a></li>
          <li><a class="dropdown-item" href="wishlist.html"><i class="fa-solid fa-heart me-2 text-danger"></i>My Wishlist (${getWishlistCount()})</a></li>
          <li><hr class="dropdown-divider"></li>
          <li><button class="dropdown-item text-danger" onclick="logoutUser()"><i class="fa-solid fa-arrow-right-from-bracket me-2"></i>Sign Out</button></li>
        </ul>
      </div>
    `;
  } else if (adminSession) {
    authContainer.innerHTML = `
      <div class="dropdown">
        <button class="btn btn-primary btn-sm dropdown-toggle d-flex align-items-center gap-2" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          <i class="fa-solid fa-shield-halved fs-6"></i>
          <span class="d-none d-md-inline fw-semibold">${escapeHTML(adminSession.name.split(' ')[0])}</span>
        </button>
        <ul class="dropdown-menu dropdown-menu-end shadow-sm">
          <li><h6 class="dropdown-header text-truncate" style="max-width: 220px;">${escapeHTML(adminSession.role || 'Admin')} &bull; ${escapeHTML(adminSession.email)}</h6></li>
          <li><a class="dropdown-item fw-semibold" href="admin.html"><i class="fa-solid fa-gauge-high me-2 text-primary"></i>Admin Dashboard</a></li>
          <li><a class="dropdown-item" href="login.html"><i class="fa-regular fa-user me-2 text-primary"></i>User Login</a></li>
          <li><hr class="dropdown-divider"></li>
          <li><button class="dropdown-item text-danger" onclick="logoutAdminFromStorefront()"><i class="fa-solid fa-arrow-right-from-bracket me-2"></i>Admin Sign Out</button></li>
        </ul>
      </div>
    `;
  } else {
    authContainer.innerHTML = `
      <div class="d-flex align-items-center gap-2">
        <div class="dropdown">
          <button class="btn btn-outline-primary btn-sm fw-semibold dropdown-toggle d-inline-flex align-items-center gap-1" type="button" id="navbar-login-dropdown" data-bs-toggle="dropdown" aria-expanded="false">
            <i class="fa-regular fa-user"></i>
            <span>Login</span>
          </button>
          <ul class="dropdown-menu dropdown-menu-end shadow-sm login-choice-menu" aria-labelledby="navbar-login-dropdown">
            <li><h6 class="dropdown-header text-uppercase small fw-bold" style="font-size: 0.7rem; letter-spacing: 0.6px; color: #AD647D;">Choose Account Type</h6></li>
            <li>
              <a class="dropdown-item d-flex align-items-center gap-2 py-2" href="login.html">
                <span class="login-choice-icon"><i class="fa-regular fa-user"></i></span>
                <span>
                  <span class="d-block fw-semibold small">User Login</span>
                  <span class="d-block text-muted" style="font-size: 0.72rem;">Shop, cart &amp; orders</span>
                </span>
              </a>
            </li>
            <li>
              <a class="dropdown-item d-flex align-items-center gap-2 py-2" href="admin-login.html">
                <span class="login-choice-icon login-choice-icon-admin"><i class="fa-solid fa-shield-halved"></i></span>
                <span>
                  <span class="d-block fw-semibold small">Admin Login</span>
                  <span class="d-block text-muted" style="font-size: 0.72rem;">Store management console</span>
                </span>
              </a>
            </li>
          </ul>
        </div>
        <a href="register.html" class="btn btn-primary btn-sm fw-semibold d-none d-sm-inline-block">
          Register
        </a>
      </div>
    `;
  }
}

// Toast notification container
function showToast(title, message, type = 'success') {
  if (typeof document === 'undefined' || typeof document.createElement !== 'function') {
    return;
  }
  let container = document.getElementById('shopease-toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'shopease-toast-container';
    container.className = 'toast-container position-fixed bottom-0 end-0 p-3';
    container.style.zIndex = '9999';
    document.body.appendChild(container);
  }

  const toastId = 'toast-' + Date.now();
  const iconMap = {
    success: 'fa-check-circle text-success',
    warning: 'fa-triangle-exclamation text-warning',
    danger: 'fa-circle-xmark text-danger',
    info: 'fa-circle-info text-primary'
  };
  const iconClass = iconMap[type] || iconMap.info;

  const toastEl = document.createElement('div');
  toastEl.className = 'toast align-items-center shadow-lg border-0 mb-2';
  toastEl.id = toastId;
  toastEl.setAttribute('role', 'alert');
  toastEl.setAttribute('aria-live', 'assertive');
  toastEl.setAttribute('aria-atomic', 'true');

  toastEl.innerHTML = `
    <div class="toast-header bg-white border-bottom-0 pb-1">
      <i class="fa-solid ${iconClass} me-2 fs-5"></i>
      <strong class="me-auto text-dark">${escapeHTML(title)}</strong>
      <small class="text-muted">just now</small>
      <button type="button" class="btn-close ms-2 mb-1" data-bs-dismiss="toast" aria-label="Close"></button>
    </div>
    <div class="toast-body pt-0 text-secondary">
      ${escapeHTML(message)}
    </div>
  `;

  container.appendChild(toastEl);
  if (typeof bootstrap !== 'undefined' && bootstrap.Toast) {
    const bsToast = new bootstrap.Toast(toastEl, { delay: 3500 });
    bsToast.show();
    toastEl.addEventListener('hidden.bs.toast', () => toastEl.remove());
  } else {
    toastEl.classList.add('show');
    setTimeout(() => toastEl.remove(), 3500);
  }
}

// Star rating HTML generator
function renderStarRating(rating) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.3;
  let html = '';

  for (let i = 1; i <= 5; i++) {
    if (i <= fullStars) {
      html += '<i class="fa-solid fa-star text-warning"></i>';
    } else if (i === fullStars + 1 && hasHalf) {
      html += '<i class="fa-solid fa-star-half-stroke text-warning"></i>';
    } else {
      html += '<i class="fa-regular fa-star text-muted"></i>';
    }
  }
  return html;
}

// Reusable Product Card generator
function renderProductCard(product, options = {}) {
  const isWish = isInWishlist(product.id);
  const discount = getDiscountPercentage(product.originalPrice, product.sellingPrice);
  const colClass = options.colClass || 'col-lg-3 col-md-4 col-sm-6 mb-4';

  return `
    <div class="${colClass}">
      <div class="card product-card h-100 border-0 shadow-sm rounded-4 overflow-hidden position-relative">
        ${discount > 0 ? `<span class="badge bg-danger position-absolute top-0 start-0 m-3 py-2 px-2 rounded-pill shadow-sm z-2 fw-semibold">-${discount}% OFF</span>` : ''}
        ${product.badge && discount === 0 ? `<span class="badge bg-primary position-absolute top-0 start-0 m-3 py-2 px-2 rounded-pill shadow-sm z-2 fw-semibold">${escapeHTML(product.badge)}</span>` : ''}
        
        <button class="btn wishlist-toggle-btn position-absolute top-0 end-0 m-3 shadow-sm rounded-circle z-2 ${isWish ? 'active' : ''}" 
                onclick="event.stopPropagation(); toggleWishlist(${product.id}, this);" 
                title="${isWish ? 'Remove from Wishlist' : 'Add to Wishlist'}">
          <i class="${isWish ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
        </button>

        <a href="product.html?id=${product.id}" class="product-img-wrap text-decoration-none">
          <img src="${escapeHTML(product.image)}" 
               alt="${escapeHTML(product.name)}" 
               class="card-img-top product-img" 
               loading="lazy" 
               onerror="handleImageError(this)">
        </a>

        <div class="card-body d-flex flex-column p-3">
          <div class="d-flex justify-content-between align-items-center mb-1">
            <span class="badge bg-light text-secondary text-uppercase fw-bold" style="font-size: 0.7rem; letter-spacing: 0.5px;">
              ${escapeHTML(product.category)}
            </span>
            <span class="stock-status-badge ${product.stock <= 10 ? 'text-danger' : 'text-success'} fw-medium" style="font-size: 0.75rem;">
              <i class="fa-solid fa-circle me-1" style="font-size: 0.5rem;"></i>${product.stock <= 5 ? `Only ${product.stock} left` : 'In Stock'}
            </span>
          </div>

          <h5 class="card-title product-title fs-6 fw-bold mb-1">
            <a href="product.html?id=${product.id}" class="text-dark text-decoration-none text-truncate-2">
              ${escapeHTML(product.name)}
            </a>
          </h5>

          <div class="d-flex align-items-center mb-2 gap-1" style="font-size: 0.85rem;">
            <div class="d-flex gap-1">${renderStarRating(product.rating)}</div>
            <span class="text-muted ms-1 fw-medium">(${product.reviewCount})</span>
          </div>

          <div class="mt-auto pt-2 border-top">
            <div class="d-flex align-items-baseline gap-2 mb-3">
              <span class="selling-price fs-5 fw-bolder text-primary">${formatPrice(product.sellingPrice)}</span>
              ${product.originalPrice > product.sellingPrice ? `<span class="original-price text-muted text-decoration-line-through small">${formatPrice(product.originalPrice)}</span>` : ''}
            </div>

            <div class="d-grid gap-2">
              <button class="btn btn-primary btn-sm py-2 rounded-pill fw-semibold add-to-cart-btn" 
                      onclick="addToCart(${product.id}, 1, true);">
                <i class="fa-solid fa-cart-plus me-1"></i> Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// Utility: escape HTML to prevent XSS
function escapeHTML(str) {
  if (typeof str !== 'string') return String(str || '');
  return str.replace(/[&<>'"]/g, 
    tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
  );
}

// ==========================================
// 5. GLOBAL INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  // Update badges on load
  updateNavBadges();
  updateAuthNav();

  // Search forms handling
  document.querySelectorAll('.navbar-search-form').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="search"], input[name="search"]');
      const query = input ? input.value.trim() : '';
      if (query) {
        window.location.href = `shop.html?search=${encodeURIComponent(query)}`;
      } else {
        window.location.href = `shop.html`;
      }
    });
  });

  // Attach window error listeners for images
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', () => handleImageError(img));
  });

  // Highlight active link in navbar
  try {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
      const href = link.getAttribute('href');
      if (href && (href === currentPath || (currentPath === '' && href === 'index.html'))) {
        link.classList.add('active', 'fw-bold', 'text-primary');
      }
    });
  } catch (e) {
    // ignore
  }
});

// Window exposure
if (typeof window !== 'undefined') {
  window.getCart = getCart;
  window.saveCart = saveCart;
  window.addToCart = addToCart;
  window.updateCartQuantity = updateCartQuantity;
  window.removeFromCart = removeFromCart;
  window.clearCart = clearCart;
  window.getCartCount = getCartCount;
  window.getCartSubtotal = getCartSubtotal;
  window.getWishlist = getWishlist;
  window.saveWishlist = saveWishlist;
  window.isInWishlist = isInWishlist;
  window.toggleWishlist = toggleWishlist;
  window.removeFromWishlist = removeFromWishlist;
  window.getWishlistCount = getWishlistCount;
  window.getRegisteredUsers = getRegisteredUsers;
  window.getCurrentUser = getCurrentUser;
  window.loginUser = loginUser;
  window.loginUserWithBackend = loginUserWithBackend;
  window.registerUser = registerUser;
  window.registerUserWithBackend = registerUserWithBackend;
  window.logoutUser = logoutUser;
  window.logoutAdminFromStorefront = logoutAdminFromStorefront;
  window.showToast = showToast;
  window.renderStarRating = renderStarRating;
  window.renderProductCard = renderProductCard;
  window.updateNavBadges = updateNavBadges;
  window.updateAuthNav = updateAuthNav;
  window.escapeHTML = escapeHTML;
}
