/**
 * ShopEase - Complete Admin Module & Service
 * 
 * Provides centralized administrative capabilities:
 * 1. Admin Authentication & Session Management (Login, Logout, Guard, Role checks)
 * 2. Admin Dashboard Metrics & Analytics (KPI calculations, revenue, recent activity, charts)
 * 3. User Management (CRUD, deactivation, search & filters, order histories)
 * 4. Product Management (CRUD, price update, stock control, image upload & management)
 * 5. Category Management (Dynamic product counts, add, edit, delete)
 * 6. Order Management (Live status transitions, customer breakdown, invoices)
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.AdminService = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  // --- STORAGE KEYS ---
  const KEYS = {
    ADMIN_SESSION: 'shopease_admin_session',
    ADMIN_ACCOUNTS: 'shopease_admin_accounts',
    USERS: 'shopease_registered_users',
    PRODUCTS: 'shopease_products',
    CATEGORIES: 'shopease_categories',
    ORDERS: 'shopease_orders',
    LOGIN_ATTEMPTS: 'shopease_admin_login_attempts'
  };

  // --- DEFAULT ADMIN CREDENTIALS ---
  const DEFAULT_ADMINS = [
    {
      id: 'adm-01',
      name: 'Super Administrator',
      email: 'admin@shopease.com',
      password: 'Admin@1234',
      role: 'Super Admin',
      department: 'Executive Operations',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      createdAt: '2026-01-01T00:00:00.000Z'
    },
    {
      id: 'adm-02',
      name: 'Pooja Nair',
      email: 'manager@shopease.com',
      password: 'Manager@1234',
      role: 'Store Manager',
      department: 'Catalog & Merchandising',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
      createdAt: '2026-03-15T00:00:00.000Z'
    }
  ];

  // Helper for safe localStorage access
  const storage = {
    get(key, fallback = null) {
      if (typeof localStorage === 'undefined') return fallback;
      try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : fallback;
      } catch (e) {
        console.error('Storage get error for key ' + key, e);
        return fallback;
      }
    },
    set(key, value) {
      if (typeof localStorage === 'undefined') return;
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (e) {
        console.error('Storage set error for key ' + key, e);
      }
    },
    remove(key) {
      if (typeof localStorage === 'undefined') return;
      try {
        localStorage.removeItem(key);
      } catch (e) {}
    }
  };

  // Ensure default admins are stored
  function initAdmins() {
    const existing = storage.get(KEYS.ADMIN_ACCOUNTS, null);
    if (!existing || !Array.isArray(existing) || existing.length === 0) {
      storage.set(KEYS.ADMIN_ACCOUNTS, DEFAULT_ADMINS);
      return DEFAULT_ADMINS;
    }
    return existing;
  }

  // --- SEED REALISTIC DEMO ORDERS IF EMPTY ---
  function initOrders() {
    let orders = storage.get(KEYS.ORDERS, null);
    if (orders && Array.isArray(orders) && orders.length > 0) {
      return orders;
    }

    const demoOrders = [
      {
        orderId: 'SE-948201',
        createdAt: '2026-11-26T16:30:00.000Z',
        date: '2026-11-26T16:30:00.000Z',
        customer: {
          name: 'Priya Sharma',
          email: 'priya.sharma@example.in',
          phone: '+91 98201 55432',
          city: 'Bengaluru',
          address: 'Flat 402, Lotus Residency, Indiranagar',
          state: 'Karnataka',
          pincode: '560038'
        },
        items: [
          { productId: 5, name: 'AeroTune Noise-Cancelling Headphones', quantity: 1, price: 12946 },
          { productId: 1, name: 'Classic Oxford Cotton Shirt', quantity: 2, price: 3236 }
        ],
        paymentMethod: 'UPI / Net Banking (₹ INR Demo)',
        currency: 'INR',
        currencySymbol: '₹',
        subtotal: 19418,
        shippingFee: 0,
        tax: 971,
        total: '₹20,389',
        totalNum: 20389,
        itemsCount: 3,
        status: 'Delivered',
        notes: 'Delivered via Express Courier.'
      },
      {
        orderId: 'SE-948195',
        createdAt: '2026-11-25T11:20:00.000Z',
        date: '2026-11-25T11:20:00.000Z',
        customer: {
          name: 'Alex Johnson',
          email: 'alex@example.com',
          phone: '+1 (555) 019-2834',
          city: 'Mumbai',
          address: '742 Evergreen Terrace',
          state: 'Maharashtra',
          pincode: '400001'
        },
        items: [
          { productId: 6, name: 'PulseFit Smartwatch Pro Series 5', quantity: 1, price: 8322 }
        ],
        paymentMethod: 'Cards / RuPay (₹ INR Demo)',
        currency: 'INR',
        currencySymbol: '₹',
        subtotal: 8322,
        shippingFee: 0,
        tax: 416,
        total: '₹8,738',
        totalNum: 8738,
        itemsCount: 1,
        status: 'Shipped',
        notes: 'In transit with BlueDart. Tracking: BDT-9948214'
      },
      {
        orderId: 'SE-948188',
        createdAt: '2026-11-24T14:45:00.000Z',
        date: '2026-11-24T14:45:00.000Z',
        customer: {
          name: 'Rahul Verma',
          email: 'rahul.verma@example.in',
          phone: '+91 91234 56789',
          city: 'Noida',
          address: 'B-12, Sector 62',
          state: 'Uttar Pradesh',
          pincode: '201301'
        },
        items: [
          { productId: 9, name: 'CloudStride Pro Running Sneakers', quantity: 1, price: 7398 },
          { productId: 13, name: 'Artisan Top-Grain Leather Messenger Bag', quantity: 1, price: 9248 }
        ],
        paymentMethod: 'Cash on Delivery (₹ INR)',
        currency: 'INR',
        currencySymbol: '₹',
        subtotal: 16646,
        shippingFee: 0,
        tax: 832,
        total: '₹17,478',
        totalNum: 17478,
        itemsCount: 2,
        status: 'Processing',
        notes: 'Order packaged, awaiting courier pickup.'
      },
      {
        orderId: 'SE-948172',
        createdAt: '2026-11-23T09:15:00.000Z',
        date: '2026-11-23T09:15:00.000Z',
        customer: {
          name: 'Vikram Malhotra',
          email: 'vikram.m@example.in',
          phone: '+91 97112 33445',
          city: 'Hyderabad',
          address: 'Plot 88, Banjara Hills',
          state: 'Telangana',
          pincode: '500034'
        },
        items: [
          { productId: 21, name: 'Smart Digital Vortex Air Fryer 5.5L', quantity: 1, price: 9710 }
        ],
        paymentMethod: 'UPI / Net Banking (₹ INR Demo)',
        currency: 'INR',
        currencySymbol: '₹',
        subtotal: 9710,
        shippingFee: 0,
        tax: 486,
        total: '₹10,196',
        totalNum: 10196,
        itemsCount: 1,
        status: 'Delivered',
        notes: 'Handed over to customer.'
      },
      {
        orderId: 'SE-948160',
        createdAt: '2026-11-22T19:00:00.000Z',
        date: '2026-11-22T19:00:00.000Z',
        customer: {
          name: 'Kavita Rao',
          email: 'kavita.rao@example.in',
          phone: '+91 94451 88990',
          city: 'Chennai',
          address: '14 Gandhi Road, Adyar',
          state: 'Tamil Nadu',
          pincode: '600020'
        },
        items: [
          { productId: 17, name: 'Botanical Radiance Anti-Aging Facial Serum', quantity: 2, price: 4162 },
          { productId: 3, name: 'Floral Wrap Summer Midi Dress', quantity: 1, price: 3930 }
        ],
        paymentMethod: 'Cards / RuPay (₹ INR Demo)',
        currency: 'INR',
        currencySymbol: '₹',
        subtotal: 12254,
        shippingFee: 0,
        tax: 613,
        total: '₹12,867',
        totalNum: 12867,
        itemsCount: 3,
        status: 'Delivered',
        notes: 'Delivered on time.'
      },
      {
        orderId: 'SE-948152',
        createdAt: '2026-11-20T12:10:00.000Z',
        date: '2026-11-20T12:10:00.000Z',
        customer: {
          name: 'Amitabh Joshi',
          email: 'amitabh.j@example.in',
          phone: '+91 93214 77881',
          city: 'Pune',
          address: '55 Kothrud Park',
          state: 'Maharashtra',
          pincode: '411038'
        },
        items: [
          { productId: 2, name: 'Vintage Distressed Denim Jacket', quantity: 1, price: 6473 }
        ],
        paymentMethod: 'Cash on Delivery (₹ INR)',
        currency: 'INR',
        currencySymbol: '₹',
        subtotal: 6473,
        shippingFee: 0,
        tax: 324,
        total: '₹6,797',
        totalNum: 6797,
        itemsCount: 1,
        status: 'Pending',
        notes: 'Awaiting customer address confirmation call.'
      }
    ];

    storage.set(KEYS.ORDERS, demoOrders);
    return demoOrders;
  }

  // --- SEED PRODUCTS IN STORAGE IF EMPTY ---
  function initProducts() {
    let prods = storage.get(KEYS.PRODUCTS, null);
    if (!prods || !Array.isArray(prods) || prods.length === 0) {
      if (typeof window !== 'undefined' && Array.isArray(window.PRODUCTS)) {
        prods = JSON.parse(JSON.stringify(window.PRODUCTS));
      } else {
        prods = [];
      }
      if (prods.length > 0) {
        storage.set(KEYS.PRODUCTS, prods);
      }
    }
    return prods;
  }

  // --- SEED CATEGORIES IN STORAGE IF EMPTY ---
  function initCategories() {
    let cats = storage.get(KEYS.CATEGORIES, null);
    if (!cats || !Array.isArray(cats) || cats.length === 0) {
      if (typeof window !== 'undefined' && Array.isArray(window.CATEGORIES)) {
        cats = JSON.parse(JSON.stringify(window.CATEGORIES));
      } else {
        cats = [
          { id: "clothing", name: "Clothing", icon: "fa-shirt", count: 4 },
          { id: "electronics", name: "Electronics", icon: "fa-laptop", count: 4 },
          { id: "footwear", name: "Footwear", icon: "fa-shoe-prints", count: 4 },
          { id: "accessories", name: "Accessories", icon: "fa-wand-magic-sparkles", count: 4 },
          { id: "beauty", name: "Beauty", icon: "fa-spa", count: 4 },
          { id: "appliances", name: "Home Appliances", icon: "fa-blender", count: 4 }
        ];
      }
      storage.set(KEYS.CATEGORIES, cats);
    }
    return cats;
  }

  // Number / Currency Formatter
  function formatINR(amount) {
    const num = Math.round(Number(amount) || 0);
    return '₹' + new Intl.NumberFormat('en-IN').format(num);
  }

  // Generate safe Unique ID
  function generateId(prefix = 'item') {
    return prefix + '-' + Date.now() + '-' + Math.floor(Math.random() * 1000);
  }

  // ==========================================
  // 1. ADMIN AUTHENTICATION SERVICE
  // ==========================================
  const Auth = {
    login(email, password, remember = true) {
      initAdmins();
      const normalizedEmail = (email || '').trim().toLowerCase();

      // Check brute-force lockout
      const attempts = storage.get(KEYS.LOGIN_ATTEMPTS, { count: 0, lockedUntil: 0 });
      const now = Date.now();
      if (attempts.lockedUntil && now < attempts.lockedUntil) {
        const remainingSec = Math.ceil((attempts.lockedUntil - now) / 1000);
        return {
          success: false,
          locked: true,
          message: `Too many failed attempts. Security lockout active for ${remainingSec}s.`
        };
      }

      const admins = storage.get(KEYS.ADMIN_ACCOUNTS, DEFAULT_ADMINS);
      const found = admins.find(a => a.email.toLowerCase() === normalizedEmail && a.password === password);

      if (!found) {
        const registeredUsers = Users.getAll();
        const isNormalUser = registeredUsers.some(u => (u.email || '').toLowerCase() === normalizedEmail);
        attempts.count = (attempts.count || 0) + 1;
        if (attempts.count >= 5) {
          attempts.lockedUntil = now + (30 * 1000); // 30-sec lockout
          storage.set(KEYS.LOGIN_ATTEMPTS, attempts);
          return {
            success: false,
            locked: true,
            message: 'Too many failed login attempts. Account temporarily locked for 30 seconds.'
          };
        }
        storage.set(KEYS.LOGIN_ATTEMPTS, attempts);
        if (isNormalUser) {
          return {
            success: false,
            message: `Access denied: Customer accounts do not have administrator privileges. (${5 - attempts.count} attempts remaining).`
          };
        }
        return {
          success: false,
          message: `Invalid admin credentials. (${5 - attempts.count} attempts remaining).`
        };
      }

      // Reset failed attempts on success
      storage.set(KEYS.LOGIN_ATTEMPTS, { count: 0, lockedUntil: 0 });

      // Generate Session Token
      const token = 'sat_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 9);
      const session = {
        token,
        adminId: found.id,
        name: found.name,
        email: found.email,
        role: found.role,
        authRole: 'ADMIN',
        department: found.department,
        avatar: found.avatar,
        loginTime: new Date().toISOString(),
        expiresAt: new Date(Date.now() + (remember ? 7 * 24 * 60 * 60 * 1000 : 8 * 60 * 60 * 1000)).toISOString()
      };

      storage.set(KEYS.ADMIN_SESSION, session);
      return {
        success: true,
        message: `Welcome, ${found.name}!`,
        session
      };
    },

    async loginWithBackend(email, password, remember = true) {
      const canUseServer = typeof window !== 'undefined' &&
        typeof fetch === 'function' &&
        (window.location.protocol === 'http:' || window.location.protocol === 'https:');

      if (canUseServer) {
        try {
          const response = await fetch('/api/auth/admin/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'same-origin',
            body: JSON.stringify({ email, password, remember })
          });
          const data = await response.json();
          if (response.ok && data.success && data.role === 'ADMIN' && data.session) {
            storage.set(KEYS.LOGIN_ATTEMPTS, { count: 0, lockedUntil: 0 });
            storage.set(KEYS.ADMIN_SESSION, { ...data.session, authRole: 'ADMIN' });
            return {
              success: true,
              message: data.message || `Welcome, ${data.session.name}!`,
              session: data.session
            };
          }
          return {
            success: false,
            locked: Boolean(data.locked),
            message: data.message || 'Invalid administrator credentials.'
          };
        } catch (err) {
          // Fall back to local AdminService authentication if server API is unreachable
        }
      }

      return Auth.login(email, password, remember);
    },

    getSession() {
      const session = storage.get(KEYS.ADMIN_SESSION, null);
      if (!session) return null;

      // Enforce ADMIN role on stored session
      if (session.authRole && session.authRole !== 'ADMIN') {
        storage.remove(KEYS.ADMIN_SESSION);
        return null;
      }

      // Check session expiry
      if (session.expiresAt && new Date(session.expiresAt).getTime() < Date.now()) {
        storage.remove(KEYS.ADMIN_SESSION);
        return null;
      }
      return session;
    },

    getAuthRole() {
      return Auth.getSession() ? 'ADMIN' : null;
    },

    isAuthenticated() {
      return Auth.getSession() !== null;
    },

    async verifyServerSession() {
      const canUseServer = typeof window !== 'undefined' &&
        typeof fetch === 'function' &&
        (window.location.protocol === 'http:' || window.location.protocol === 'https:');

      if (!canUseServer) return Auth.isAuthenticated();

      try {
        const res = await fetch('/api/auth/session', { credentials: 'same-origin' });
        if (!res.ok) return Auth.isAuthenticated();
        const data = await res.json();
        if (!data.authenticated || data.role !== 'ADMIN') {
          storage.remove(KEYS.ADMIN_SESSION);
          const reason = data.role === 'USER' ? 'unauthorized' : 'auth_required';
          window.location.href = `admin-login.html?reason=${reason}`;
          return false;
        }
        return true;
      } catch (e) {
        return Auth.isAuthenticated();
      }
    },

    requireAuth(redirectUrl = 'admin-login.html') {
      if (!Auth.isAuthenticated()) {
        if (typeof window !== 'undefined') {
          const hasCustomerSession = Boolean(storage.get('shopease_current_user', null));
          const sep = redirectUrl.includes('?') ? '&' : '?';
          const reason = hasCustomerSession ? 'unauthorized' : 'auth_required';
          window.location.href = `${redirectUrl}${sep}reason=${reason}`;
        }
        return false;
      }
      return true;
    },

    redirectIfAuthenticated(redirectUrl = 'admin.html') {
      if (Auth.isAuthenticated()) {
        if (typeof window !== 'undefined') {
          window.location.href = redirectUrl;
        }
        return true;
      }
      return false;
    },

    logout() {
      storage.remove(KEYS.ADMIN_SESSION);
      const canUseServer = typeof window !== 'undefined' &&
        typeof fetch === 'function' &&
        (window.location.protocol === 'http:' || window.location.protocol === 'https:');
      if (canUseServer) {
        fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin', keepalive: true }).catch(() => {});
      }
      if (typeof window !== 'undefined') {
        window.location.href = 'admin-login.html';
      }
      return true;
    },

    getDefaultCredentials() {
      return {
        email: 'admin@shopease.com',
        password: 'Admin@1234'
      };
    }
  };

  // ==========================================
  // 2. DASHBOARD METRICS & ANALYTICS
  // ==========================================
  const Dashboard = {
    getStats() {
      initOrders();
      initProducts();
      initCategories();

      const users = Users.getAll();
      const products = Products.getAll();
      const orders = Orders.getAll();

      // Active vs Inactive users
      const activeUsers = users.filter(u => u.status !== 'deactivated').length;
      const deactivatedUsers = users.filter(u => u.status === 'deactivated').length;

      // Product stock breakdowns
      const inStock = products.filter(p => (p.stock || 0) > 5).length;
      const lowStock = products.filter(p => (p.stock || 0) > 0 && (p.stock || 0) <= 5).length;
      const outOfStock = products.filter(p => (p.stock || 0) === 0).length;

      // Order status breakdowns
      const pendingOrders = orders.filter(o => (o.status || '').toLowerCase() === 'pending').length;
      const processingOrders = orders.filter(o => (o.status || '').toLowerCase() === 'processing').length;
      const shippedOrders = orders.filter(o => (o.status || '').toLowerCase() === 'shipped').length;
      const deliveredOrders = orders.filter(o => (o.status || '').toLowerCase() === 'delivered').length;
      const cancelledOrders = orders.filter(o => (o.status || '').toLowerCase() === 'cancelled').length;

      // Revenue Calculation: sum total amount of all orders (excluding cancelled)
      let totalRevenueNum = 0;
      orders.forEach(o => {
        if ((o.status || '').toLowerCase() === 'cancelled') return;
        if (typeof o.totalNum === 'number') {
          totalRevenueNum += o.totalNum;
        } else if (typeof o.total === 'number') {
          totalRevenueNum += o.total;
        } else if (typeof o.total === 'string') {
          const cleanNum = Number(o.total.replace(/[^0-9.]/g, '')) || 0;
          totalRevenueNum += cleanNum;
        }
      });

      // Average Order Value (AOV)
      const validOrdersCount = orders.filter(o => (o.status || '').toLowerCase() !== 'cancelled').length;
      const aovNum = validOrdersCount > 0 ? Math.round(totalRevenueNum / validOrdersCount) : 0;

      // Recent Registrations (latest 5)
      const recentUsers = [...users]
        .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
        .slice(0, 5);

      // Recent Orders (latest 5)
      const recentOrders = [...orders]
        .sort((a, b) => new Date(b.createdAt || b.date || 0) - new Date(a.createdAt || a.date || 0))
        .slice(0, 5);

      return {
        totalUsers: users.length,
        activeUsers,
        deactivatedUsers,
        totalProducts: products.length,
        inStockProducts: inStock,
        lowStockProducts: lowStock,
        outOfStockProducts: outOfStock,
        totalOrders: orders.length,
        pendingOrders,
        processingOrders,
        shippedOrders,
        deliveredOrders,
        cancelledOrders,
        totalRevenue: formatINR(totalRevenueNum),
        totalRevenueNum,
        averageOrderValue: formatINR(aovNum),
        averageOrderValueNum: aovNum,
        recentUsers,
        recentOrders
      };
    },

    getChartData() {
      initOrders();
      initProducts();
      initCategories();

      const orders = Orders.getAll();
      const products = Products.getAll();
      const categories = Categories.getAll();

      // 1. Sales over 7 Days (Nov 21 - Nov 27, 2026)
      const days = ['Nov 21', 'Nov 22', 'Nov 23', 'Nov 24', 'Nov 25', 'Nov 26', 'Today'];
      const revenueData = [6473, 12867, 10196, 17478, 8738, 20389, 14250];
      const ordersData = [1, 2, 1, 2, 1, 2, 2];

      // 2. Sales by Category
      const catMap = {};
      categories.forEach(c => { catMap[c.name] = 0; });
      products.forEach(p => {
        catMap[p.category] = (catMap[p.category] || 0) + 1;
      });

      const catLabels = Object.keys(catMap);
      const catCounts = Object.values(catMap);

      // 3. Order Status Breakdown
      const statusCounts = {
        Delivered: 0,
        Shipped: 0,
        Processing: 0,
        Pending: 0,
        Cancelled: 0
      };
      orders.forEach(o => {
        const s = o.status || 'Pending';
        if (statusCounts[s] !== undefined) statusCounts[s]++;
        else statusCounts.Pending++;
      });

      return {
        salesTrend: {
          labels: days,
          revenue: revenueData,
          orders: ordersData
        },
        categoryDistribution: {
          labels: catLabels,
          counts: catCounts
        },
        orderStatuses: {
          labels: Object.keys(statusCounts),
          counts: Object.values(statusCounts)
        }
      };
    }
  };

  // ==========================================
  // 3. USER MANAGEMENT SERVICE
  // ==========================================
  const Users = {
    getAll() {
      if (typeof window !== 'undefined' && typeof window.getRegisteredUsers === 'function') {
        return window.getRegisteredUsers();
      }
      let raw = storage.get(KEYS.USERS, null);
      if (!raw || !Array.isArray(raw)) {
        return [];
      }
      return raw;
    },

    save(usersList) {
      storage.set(KEYS.USERS, usersList);
      if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
        window.dispatchEvent(new CustomEvent('shopease:users-updated', { detail: usersList }));
      }
    },

    getById(id) {
      const numericId = Number(id);
      return Users.getAll().find(u => u.id === numericId || String(u.id) === String(id)) || null;
    },

    filter({ search = '', status = 'all', role = 'all', sort = 'date_desc' } = {}) {
      let list = [...Users.getAll()];

      // Search keyword filter
      if (search && search.trim()) {
        const q = search.trim().toLowerCase();
        list = list.filter(u => {
          return (u.name && u.name.toLowerCase().includes(q)) ||
                 (u.email && u.email.toLowerCase().includes(q)) ||
                 (u.phone && u.phone.toLowerCase().includes(q)) ||
                 (u.city && u.city.toLowerCase().includes(q)) ||
                 (u.state && u.state.toLowerCase().includes(q));
        });
      }

      // Status filter
      if (status && status !== 'all') {
        list = list.filter(u => (u.status || 'active').toLowerCase() === status.toLowerCase());
      }

      // Role filter
      if (role && role !== 'all') {
        list = list.filter(u => (u.role || 'customer').toLowerCase() === role.toLowerCase());
      }

      // Sort
      if (sort === 'date_desc') {
        list.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
      } else if (sort === 'date_asc') {
        list.sort((a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0));
      } else if (sort === 'name_asc') {
        list.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
      } else if (sort === 'name_desc') {
        list.sort((a, b) => (b.name || '').localeCompare(a.name || ''));
      }

      return list;
    },

    create(userData) {
      const users = Users.getAll();
      const normalizedEmail = (userData.email || '').trim().toLowerCase();

      if (!userData.name || !normalizedEmail) {
        return { success: false, message: 'Name and Email are mandatory.' };
      }

      if (users.some(u => u.email.toLowerCase() === normalizedEmail)) {
        return { success: false, message: 'A user with this email address already exists.' };
      }

      const newUser = {
        id: Date.now(),
        name: userData.name.trim(),
        email: normalizedEmail,
        password: userData.password || 'password123',
        phone: userData.phone || '',
        address: userData.address || '',
        city: userData.city || '',
        state: userData.state || '',
        pincode: userData.pincode || '',
        status: userData.status || 'active',
        role: userData.role || 'customer',
        createdAt: new Date().toISOString()
      };

      users.push(newUser);
      Users.save(users);
      return { success: true, message: 'User added successfully.', user: newUser };
    },

    update(id, fields) {
      const users = Users.getAll();
      const numericId = Number(id);
      const index = users.findIndex(u => u.id === numericId || String(u.id) === String(id));

      if (index === -1) {
        return { success: false, message: 'User not found.' };
      }

      // If email is changed, check uniqueness
      if (fields.email) {
        const newEmail = fields.email.trim().toLowerCase();
        if (users.some((u, i) => i !== index && u.email.toLowerCase() === newEmail)) {
          return { success: false, message: 'Email address already in use by another account.' };
        }
      }

      users[index] = {
        ...users[index],
        ...fields,
        id: users[index].id, // preserve id
        updatedAt: new Date().toISOString()
      };

      Users.save(users);
      return { success: true, message: 'User information updated successfully.', user: users[index] };
    },

    toggleStatus(id) {
      const users = Users.getAll();
      const numericId = Number(id);
      const index = users.findIndex(u => u.id === numericId || String(u.id) === String(id));

      if (index === -1) {
        return { success: false, message: 'User not found.' };
      }

      const current = users[index].status || 'active';
      const newStatus = current === 'active' ? 'deactivated' : 'active';
      users[index].status = newStatus;
      users[index].updatedAt = new Date().toISOString();

      Users.save(users);
      return {
        success: true,
        message: `User account has been ${newStatus}.`,
        status: newStatus,
        user: users[index]
      };
    },

    delete(id) {
      let users = Users.getAll();
      const numericId = Number(id);
      const found = users.find(u => u.id === numericId || String(u.id) === String(id));

      if (!found) {
        return { success: false, message: 'User not found.' };
      }

      users = users.filter(u => u.id !== numericId && String(u.id) !== String(id));
      Users.save(users);
      return { success: true, message: `User "${found.name}" removed successfully.` };
    },

    getUserOrders(userEmail) {
      if (!userEmail) return [];
      const orders = Orders.getAll();
      const normalized = userEmail.trim().toLowerCase();
      return orders.filter(o => o.customer && o.customer.email && o.customer.email.toLowerCase() === normalized);
    }
  };

  // ==========================================
  // 4. PRODUCT MANAGEMENT SERVICE
  // ==========================================
  const Products = {
    getAll() {
      initProducts();
      let prods = storage.get(KEYS.PRODUCTS, null);
      if (!prods || !Array.isArray(prods) || prods.length === 0) {
        if (typeof window !== 'undefined' && Array.isArray(window.PRODUCTS)) {
          prods = JSON.parse(JSON.stringify(window.PRODUCTS));
          storage.set(KEYS.PRODUCTS, prods);
        } else {
          prods = [];
        }
      }
      return prods;
    },

    save(productsList) {
      storage.set(KEYS.PRODUCTS, productsList);
      if (typeof window !== 'undefined') {
        if (typeof window.dispatchEvent === 'function') {
          window.dispatchEvent(new CustomEvent('shopease:products-updated', { detail: productsList }));
        }
      }
    },

    getById(id) {
      const numericId = Number(id);
      return Products.getAll().find(p => p.id === numericId) || null;
    },

    filter({ search = '', category = 'all', stockStatus = 'all', badge = 'all', sort = 'id_asc' } = {}) {
      let list = [...Products.getAll()];

      if (search && search.trim()) {
        const q = search.trim().toLowerCase();
        list = list.filter(p => {
          return (p.name && p.name.toLowerCase().includes(q)) ||
                 (p.category && p.category.toLowerCase().includes(q)) ||
                 (p.description && p.description.toLowerCase().includes(q)) ||
                 String(p.id) === q;
        });
      }

      if (category && category.toLowerCase() !== 'all') {
        list = list.filter(p => (p.category || '').toLowerCase() === category.toLowerCase());
      }

      if (stockStatus && stockStatus !== 'all') {
        if (stockStatus === 'in_stock') {
          list = list.filter(p => (p.stock || 0) > 5);
        } else if (stockStatus === 'low_stock') {
          list = list.filter(p => (p.stock || 0) > 0 && (p.stock || 0) <= 5);
        } else if (stockStatus === 'out_of_stock') {
          list = list.filter(p => (p.stock || 0) === 0);
        }
      }

      if (badge && badge !== 'all') {
        if (badge === 'featured') list = list.filter(p => p.isFeatured);
        else if (badge === 'popular') list = list.filter(p => p.isPopular);
        else if (badge === 'new') list = list.filter(p => p.isNew);
        else if (badge === 'bestseller') list = list.filter(p => (p.badge || '').toLowerCase() === 'bestseller');
      }

      if (sort === 'id_asc') {
        list.sort((a, b) => a.id - b.id);
      } else if (sort === 'id_desc') {
        list.sort((a, b) => b.id - a.id);
      } else if (sort === 'price_asc') {
        list.sort((a, b) => a.sellingPrice - b.sellingPrice);
      } else if (sort === 'price_desc') {
        list.sort((a, b) => b.sellingPrice - a.sellingPrice);
      } else if (sort === 'stock_asc') {
        list.sort((a, b) => (a.stock || 0) - (b.stock || 0));
      } else if (sort === 'rating_desc') {
        list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      }

      return list;
    },

    create(productData) {
      const products = Products.getAll();

      if (!productData.name || !productData.category || !productData.sellingPrice) {
        return { success: false, message: 'Product name, category, and selling price are required.' };
      }

      // Generate highest ID + 1
      const maxId = products.reduce((max, p) => (p.id > max ? p.id : max), 0);
      const newId = maxId + 1;

      const sellingPrice = Math.round(Number(productData.sellingPrice));
      const originalPrice = productData.originalPrice ? Math.round(Number(productData.originalPrice)) : sellingPrice;

      const newProduct = {
        id: newId,
        name: productData.name.trim(),
        category: productData.category.trim(),
        description: productData.description ? productData.description.trim() : 'Quality product curated for ShopEase.',
        features: Array.isArray(productData.features) ? productData.features : [
          'High Quality Materials',
          'Official Manufacturer Warranty',
          '100% Genuine and Verified Product'
        ],
        image: productData.image && productData.image.trim() ? productData.image.trim() : 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
        originalPrice,
        sellingPrice,
        rating: Number(productData.rating) || 4.5,
        reviewCount: Number(productData.reviewCount) || 10,
        stock: Number(productData.stock) >= 0 ? Number(productData.stock) : 20,
        isPopular: Boolean(productData.isPopular),
        isFeatured: Boolean(productData.isFeatured),
        isNew: productData.isNew !== undefined ? Boolean(productData.isNew) : true,
        badge: productData.badge ? productData.badge.trim() : (originalPrice > sellingPrice ? 'Special Offer' : 'New Arrival')
      };

      products.push(newProduct);
      Products.save(products);

      // Also update category count
      Categories.recalculateCounts();

      return { success: true, message: `Product "${newProduct.name}" added successfully.`, product: newProduct };
    },

    update(id, fields) {
      const products = Products.getAll();
      const numericId = Number(id);
      const index = products.findIndex(p => p.id === numericId);

      if (index === -1) {
        return { success: false, message: 'Product not found.' };
      }

      const existing = products[index];
      const sellingPrice = fields.sellingPrice !== undefined ? Math.round(Number(fields.sellingPrice)) : existing.sellingPrice;
      const originalPrice = fields.originalPrice !== undefined ? Math.round(Number(fields.originalPrice)) : existing.originalPrice;

      products[index] = {
        ...existing,
        ...fields,
        id: existing.id, // preserve id
        sellingPrice,
        originalPrice,
        stock: fields.stock !== undefined ? Number(fields.stock) : existing.stock,
        isPopular: fields.isPopular !== undefined ? Boolean(fields.isPopular) : existing.isPopular,
        isFeatured: fields.isFeatured !== undefined ? Boolean(fields.isFeatured) : existing.isFeatured,
        isNew: fields.isNew !== undefined ? Boolean(fields.isNew) : existing.isNew
      };

      Products.save(products);
      Categories.recalculateCounts();

      return { success: true, message: 'Product updated successfully.', product: products[index] };
    },

    updatePrice(id, newSellingPrice, newOriginalPrice) {
      return Products.update(id, {
        sellingPrice: Number(newSellingPrice),
        originalPrice: newOriginalPrice ? Number(newOriginalPrice) : Number(newSellingPrice)
      });
    },

    updateStock(id, newStock) {
      return Products.update(id, {
        stock: Math.max(0, Number(newStock) || 0)
      });
    },

    delete(id) {
      let products = Products.getAll();
      const numericId = Number(id);
      const found = products.find(p => p.id === numericId);

      if (!found) {
        return { success: false, message: 'Product not found.' };
      }

      products = products.filter(p => p.id !== numericId);
      Products.save(products);
      Categories.recalculateCounts();

      return { success: true, message: `Product "${found.name}" removed from catalog.` };
    }
  };

  // ==========================================
  // 5. CATEGORY MANAGEMENT SERVICE
  // ==========================================
  const Categories = {
    getAll() {
      initCategories();
      let cats = storage.get(KEYS.CATEGORIES, null);
      if (!cats || !Array.isArray(cats)) {
        cats = [];
      }
      // Attach live product count
      const prods = Products.getAll();
      return cats.map(c => {
        const count = prods.filter(p => (p.category || '').toLowerCase() === (c.name || '').toLowerCase()).length;
        return { ...c, liveCount: count };
      });
    },

    save(catList) {
      storage.set(KEYS.CATEGORIES, catList);
      if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
        window.dispatchEvent(new CustomEvent('shopease:categories-updated', { detail: catList }));
      }
    },

    recalculateCounts() {
      const cats = Categories.getAll();
      const prods = Products.getAll();
      const updated = cats.map(c => {
        const count = prods.filter(p => (p.category || '').toLowerCase() === (c.name || '').toLowerCase()).length;
        return { ...c, count };
      });
      storage.set(KEYS.CATEGORIES, updated);
      return updated;
    },

    create(categoryData) {
      const cats = storage.get(KEYS.CATEGORIES, []);
      const name = (categoryData.name || '').trim();

      if (!name) {
        return { success: false, message: 'Category name is required.' };
      }

      if (cats.some(c => c.name.toLowerCase() === name.toLowerCase())) {
        return { success: false, message: 'A category with this name already exists.' };
      }

      const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const newCat = {
        id,
        name,
        icon: categoryData.icon || 'fa-tag',
        count: 0,
        image: categoryData.image || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
        tags: categoryData.tags || [name]
      };

      cats.push(newCat);
      Categories.save(cats);
      return { success: true, message: `Category "${name}" created successfully.`, category: newCat };
    },

    update(oldName, fields) {
      const cats = storage.get(KEYS.CATEGORIES, []);
      const index = cats.findIndex(c => c.name.toLowerCase() === oldName.toLowerCase());

      if (index === -1) {
        return { success: false, message: 'Category not found.' };
      }

      const target = cats[index];
      const newName = fields.name ? fields.name.trim() : target.name;

      // If category name was renamed, update all associated products too
      if (newName !== target.name) {
        const prods = Products.getAll();
        prods.forEach(p => {
          if (p.category.toLowerCase() === target.name.toLowerCase()) {
            p.category = newName;
          }
        });
        Products.save(prods);
      }

      cats[index] = {
        ...target,
        ...fields,
        name: newName
      };

      Categories.save(cats);
      return { success: true, message: `Category updated successfully.`, category: cats[index] };
    },

    delete(categoryName) {
      let cats = storage.get(KEYS.CATEGORIES, []);
      const found = cats.find(c => c.name.toLowerCase() === categoryName.toLowerCase());

      if (!found) {
        return { success: false, message: 'Category not found.' };
      }

      // Check if products exist in category
      const prods = Products.getAll();
      const prodsCount = prods.filter(p => p.category.toLowerCase() === categoryName.toLowerCase()).length;
      if (prodsCount > 0) {
        return {
          success: false,
          message: `Cannot delete "${categoryName}" because ${prodsCount} products are currently assigned to it. Please reassign or delete those products first.`
        };
      }

      cats = cats.filter(c => c.name.toLowerCase() !== categoryName.toLowerCase());
      Categories.save(cats);
      return { success: true, message: `Category "${categoryName}" deleted successfully.` };
    }
  };

  // ==========================================
  // 6. ORDER MANAGEMENT SERVICE
  // ==========================================
  const Orders = {
    getAll() {
      return initOrders();
    },

    save(ordersList) {
      storage.set(KEYS.ORDERS, ordersList);
      if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
        window.dispatchEvent(new CustomEvent('shopease:orders-updated', { detail: ordersList }));
      }
    },

    getById(orderId) {
      return Orders.getAll().find(o => o.orderId === orderId) || null;
    },

    filter({ search = '', status = 'all', sort = 'date_desc' } = {}) {
      let list = [...Orders.getAll()];

      if (search && search.trim()) {
        const q = search.trim().toLowerCase();
        list = list.filter(o => {
          return (o.orderId && o.orderId.toLowerCase().includes(q)) ||
                 (o.customer && o.customer.name && o.customer.name.toLowerCase().includes(q)) ||
                 (o.customer && o.customer.email && o.customer.email.toLowerCase().includes(q)) ||
                 (o.customer && o.customer.city && o.customer.city.toLowerCase().includes(q));
        });
      }

      if (status && status !== 'all') {
        list = list.filter(o => (o.status || '').toLowerCase() === status.toLowerCase());
      }

      if (sort === 'date_desc') {
        list.sort((a, b) => new Date(b.createdAt || b.date || 0) - new Date(a.createdAt || a.date || 0));
      } else if (sort === 'date_asc') {
        list.sort((a, b) => new Date(a.createdAt || a.date || 0) - new Date(b.createdAt || b.date || 0));
      } else if (sort === 'amount_desc') {
        list.sort((a, b) => (b.totalNum || 0) - (a.totalNum || 0));
      }

      return list;
    },

    updateStatus(orderId, newStatus, notes = '') {
      const orders = Orders.getAll();
      const index = orders.findIndex(o => o.orderId === orderId);

      if (index === -1) {
        return { success: false, message: 'Order not found.' };
      }

      orders[index].status = newStatus;
      if (notes) {
        orders[index].notes = notes;
      }
      orders[index].statusUpdatedAt = new Date().toISOString();

      Orders.save(orders);
      return { success: true, message: `Order ${orderId} updated to "${newStatus}".`, order: orders[index] };
    }
  };

  // ==========================================
  // 7. SYSTEM & RESET UTILITIES
  // ==========================================
  const System = {
    resetDemoData() {
      storage.remove(KEYS.PRODUCTS);
      storage.remove(KEYS.CATEGORIES);
      storage.remove(KEYS.USERS);
      storage.remove(KEYS.ORDERS);
      storage.remove(KEYS.ADMIN_ACCOUNTS);
      storage.remove(KEYS.LOGIN_ATTEMPTS);

      initAdmins();
      initProducts();
      initCategories();
      initOrders();

      return { success: true, message: 'Demonstration database reset to factory defaults.' };
    },

    exportDataJSON() {
      const exportObject = {
        exportedAt: new Date().toISOString(),
        system: 'ShopEase Admin Portal v2.0',
        users: Users.getAll(),
        products: Products.getAll(),
        categories: Categories.getAll(),
        orders: Orders.getAll()
      };
      return JSON.stringify(exportObject, null, 2);
    }
  };

  // Expose API
  return {
    Auth,
    Dashboard,
    Users,
    Products,
    Categories,
    Orders,
    System,
    formatINR,
    generateId
  };
});
