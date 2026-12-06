/**
 * ShopEase - AI Shopping Assistant Chatbot Widget
 * Floating assistant for all main storefront pages, connected to /api/chat
 * with real ShopEase product, cart, wishlist, and order context.
 */
(function () {
  'use strict';

  const WELCOME_MESSAGE = "Hi! Welcome to ShopEase. I'm your AI Shopping Assistant. How can I help you today?";
  const STORAGE_HISTORY_KEY = 'shopease_chat_history_v1';
  const STORAGE_OPEN_KEY = 'shopease_chat_open_v1';

  const DEFAULT_SUGGESTIONS = [
    'Find Products',
    'Best Offers',
    'My Cart',
    'My Wishlist',
    'Payment Help',
    'Order Help'
  ];

  let chatHistory = [];
  let isWaiting = false;

  function isAdminPage() {
    const path = (window.location.pathname || '').toLowerCase();
    return path.endsWith('/admin.html') ||
      path.endsWith('/admin-login.html') ||
      path.endsWith('/admin') ||
      (document.body && document.body.classList.contains('admin-body'));
  }

  function escapeText(str) {
    if (typeof escapeHTML === 'function') return escapeHTML(str);
    return String(str || '').replace(/[&<>'"]/g, tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag));
  }

  function formatAssistantMarkdown(rawText) {
    const escaped = escapeText(rawText);
    // Links: [label](url) - allow safe relative .html links or https:// links
    let html = escaped.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (match, label, url) => {
      const cleanUrl = url.trim();
      const isSafe = /^[a-z0-9_-]+\.html(\?[^"'\s<>]*)?(#[^"'\s<>]*)?$/i.test(cleanUrl) ||
        /^https?:\/\/[^\s"<>]+$/i.test(cleanUrl);
      if (!isSafe) return label;
      const targetAttr = cleanUrl.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : '';
      return `<a href="${cleanUrl}" class="chatbot-link"${targetAttr}>${label}</a>`;
    });

    // Bold **text**
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    // Inline code `text`
    html = html.replace(/`([^`]+)`/g, '<code class="chatbot-code">$1</code>');
    // Bullet lines & line breaks
    html = html.replace(/\n/g, '<br>');
    return html;
  }

  function loadSessionState() {
    try {
      const saved = sessionStorage.getItem(STORAGE_HISTORY_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          chatHistory = parsed;
          return;
        }
      }
    } catch (e) {
      // ignore
    }
    chatHistory = [
      { role: 'assistant', content: WELCOME_MESSAGE, suggestions: DEFAULT_SUGGESTIONS }
    ];
  }

  function saveSessionState() {
    try {
      sessionStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(chatHistory.slice(-24)));
    } catch (e) {
      // ignore
    }
  }

  function gatherClientContext() {
    const cart = typeof getCart === 'function' ? getCart() : [];
    const wishlist = typeof getWishlist === 'function' ? getWishlist() : [];
    const user = typeof getCurrentUser === 'function' ? getCurrentUser() : null;
    let localOrders = [];
    try {
      const rawOrders = localStorage.getItem('shopease_orders');
      if (rawOrders) {
        const parsed = JSON.parse(rawOrders);
        if (Array.isArray(parsed)) localOrders = parsed.slice(0, 20);
      }
    } catch (e) {
      // ignore
    }

    return {
      cart,
      wishlist,
      userName: user ? user.name : null,
      userEmail: user ? user.email : null,
      localOrders
    };
  }

  // Local grounded fallback when running via file:// or when backend is unreachable
  function localGroundedFallback(message) {
    const q = String(message || '').toLowerCase();
    const products = typeof getAllProducts === 'function' ? getAllProducts() : (window.PRODUCTS || []);
    const fmt = typeof formatPrice === 'function' ? formatPrice : (n => `₹${new Intl.NumberFormat('en-IN').format(Math.round(Number(n) || 0))}`);
    const ctx = gatherClientContext();

    if (/\b(my cart|cart|bag)\b/i.test(q)) {
      if (!ctx.cart.length) {
        return {
          reply: "Your cart is currently empty! Explore [Shop](shop.html) or [Offers](offers.html) to add products. Orders over **₹5,000** get **FREE shipping**.",
          suggestions: ['Find Products', 'Best Offers', 'My Wishlist']
        };
      }
      let subtotal = 0;
      const lines = ctx.cart.map(item => {
        const p = products.find(pr => pr.id === Number(item.productId));
        if (!p) return null;
        const lineTotal = p.sellingPrice * (item.quantity || 1);
        subtotal += lineTotal;
        return `• **${p.name}** × ${item.quantity} — **${fmt(lineTotal)}**`;
      }).filter(Boolean).join('\n');
      const freeRem = Math.max(0, 5000 - subtotal);
      return {
        reply: `Here is your cart:\n\n${lines}\n\n**Subtotal:** ${fmt(subtotal)}\n${freeRem === 0 ? 'You qualify for **FREE shipping**!' : `Add **${fmt(freeRem)}** more for **FREE shipping**.`}\n\nOpen [My Cart](cart.html) or [Checkout](checkout.html).`,
        suggestions: ['Best Offers', 'Payment Help', 'Order Help']
      };
    }

    if (/\b(wishlist|wish list|saved)\b/i.test(q)) {
      if (!ctx.wishlist.length) {
        return {
          reply: "Your wishlist is empty right now. Click the heart icon on any item in [Shop](shop.html) to save it!",
          suggestions: ['Find Products', 'Best Offers', 'My Cart']
        };
      }
      const lines = ctx.wishlist.map(id => {
        const p = products.find(pr => pr.id === Number(id));
        return p ? `• **[${p.name}](product.html?id=${p.id})** — **${fmt(p.sellingPrice)}**` : null;
      }).filter(Boolean).join('\n');
      return {
        reply: `You have **${ctx.wishlist.length}** saved item(s) in your [Wishlist](wishlist.html):\n\n${lines}`,
        suggestions: ['My Cart', 'Find Products', 'Best Offers']
      };
    }

    if (/\b(offer|offers|deal|discount|coupon)\b/i.test(q)) {
      const deals = [...products]
        .filter(p => p.originalPrice > p.sellingPrice)
        .sort((a, b) => (b.originalPrice - b.sellingPrice) / b.originalPrice - (a.originalPrice - a.sellingPrice) / a.originalPrice)
        .slice(0, 3)
        .map(p => `• **[${p.name}](product.html?id=${p.id})** — **${fmt(p.sellingPrice)}** (was ${fmt(p.originalPrice)})`)
        .join('\n');
      return {
        reply: `**Active Promo Codes:**\n• \`SAVE10\` — 10% instant discount\n• \`WELCOME20\` — 20% welcome offer\n• \`FREESHIP\` — Free Express delivery\n\n**Top Deals:**\n${deals}\n\nSee more on [Offers](offers.html).`,
        suggestions: ['Find Products', 'My Cart', 'Payment Help']
      };
    }

    if (/\b(payment|pay|upi|cod|card|rupay)\b/i.test(q)) {
      return {
        reply: "**ShopEase Payment Options (₹ INR):**\n• Cash on Delivery (₹ INR)\n• Cards / RuPay (₹ INR Demo)\n• UPI / Net Banking (₹ INR Demo)\n\nOrders include 5% tax. Shipping is **FREE** over **₹5,000** (otherwise **₹924**). Use `SAVE10`, `WELCOME20`, or `FREESHIP` in [Cart](cart.html).",
        suggestions: ['My Cart', 'Order Help', 'Best Offers']
      };
    }

    if (/\b(order|checkout|delivery|shipping|return)\b/i.test(q)) {
      return {
        reply: "**Ordering, Delivery & Returns:**\n• Add items to [Cart](cart.html) and complete [Checkout](checkout.html).\n• Ships within **24 hours** and arrives in **2–4 business days** (Free over **₹5,000**).\n• **30-day** easy returns & **1-year** electronics warranty.",
        suggestions: ['Payment Help', 'My Cart', 'Find Products']
      };
    }

    const top = [...products].sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, 4)
      .map(p => `• **[${p.name}](product.html?id=${p.id})** — **${fmt(p.sellingPrice)}** (★ ${p.rating})`)
      .join('\n');
    return {
      reply: `Here are top-rated picks from our **${products.length}-item catalog** (all prices in **₹ INR**):\n\n${top}\n\nBrowse everything on the [Shop Page](shop.html)!`,
      suggestions: ['Best Offers', 'My Cart', 'Payment Help', 'Order Help']
    };
  }

  function injectChatbotUI() {
    if (document.getElementById('shopease-chatbot-root')) return;

    const root = document.createElement('div');
    root.id = 'shopease-chatbot-root';
    root.className = 'shopease-chatbot-root';
    root.innerHTML = `
      <!-- Floating Launcher Button -->
      <button type="button"
              id="chatbot-launcher-btn"
              class="chatbot-launcher-btn"
              aria-label="Open ShopEase AI Shopping Assistant"
              aria-expanded="false"
              title="Chat with ShopEase AI Assistant">
        <span class="chatbot-launcher-avatar" aria-hidden="true">
          <svg viewBox="0 0 64 64" width="34" height="34" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M22 22C22 15.3726 26.4772 10 32 10C37.5228 10 42 15.3726 42 22" stroke="#AD647D" stroke-width="4" stroke-linecap="round"/>
            <rect x="12" y="21" width="40" height="33" rx="12" fill="#FFFFFF" stroke="#AD647D" stroke-width="3.2"/>
            <circle cx="25" cy="35" r="3" fill="#AD647D"/>
            <circle cx="39" cy="35" r="3" fill="#AD647D"/>
            <circle cx="20" cy="40" r="2.4" fill="#F8BBD0"/>
            <circle cx="44" cy="40" r="2.4" fill="#F8BBD0"/>
            <path d="M26 42.5C28 45 36 45 38 42.5" stroke="#AD647D" stroke-width="2.8" stroke-linecap="round"/>
            <circle cx="49" cy="18" r="5" fill="#F48FB1" stroke="#FFFFFF" stroke-width="2"/>
          </svg>
        </span>
        <span class="chatbot-launcher-badge" aria-hidden="true">AI</span>
      </button>

      <!-- Chatbot Window -->
      <section id="chatbot-window"
               class="chatbot-window"
               role="dialog"
               aria-label="ShopEase AI Shopping Assistant"
               aria-hidden="true">
        <header class="chatbot-header">
          <div class="d-flex align-items-center gap-2">
            <div class="chatbot-header-avatar" aria-hidden="true">
              <svg viewBox="0 0 64 64" width="26" height="26" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 22C22 15.3726 26.4772 10 32 10C37.5228 10 42 15.3726 42 22" stroke="#AD647D" stroke-width="4" stroke-linecap="round"/>
                <rect x="12" y="21" width="40" height="33" rx="12" fill="#FFFFFF" stroke="#AD647D" stroke-width="3.2"/>
                <circle cx="25" cy="35" r="3" fill="#AD647D"/>
                <circle cx="39" cy="35" r="3" fill="#AD647D"/>
                <path d="M26 42.5C28 45 36 45 38 42.5" stroke="#AD647D" stroke-width="2.8" stroke-linecap="round"/>
              </svg>
            </div>
            <div>
              <div class="chatbot-title">ShopEase AI Assistant</div>
              <div class="chatbot-subtitle">
                <span class="chatbot-online-dot"></span> Online &bull; Shopping Help in ₹
              </div>
            </div>
          </div>
          <div class="d-flex align-items-center gap-1">
            <button type="button" id="chatbot-clear-btn" class="chatbot-icon-btn" title="Clear Chat" aria-label="Clear chat">
              <i class="fa-solid fa-trash-can"></i>
            </button>
            <button type="button" id="chatbot-close-btn" class="chatbot-icon-btn" title="Close Chat" aria-label="Close chat">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>
        </header>

        <div id="chatbot-messages" class="chatbot-messages" aria-live="polite"></div>

        <div id="chatbot-quick-bar" class="chatbot-quick-bar"></div>

        <form id="chatbot-form" class="chatbot-input-bar" novalidate>
          <input type="text"
                 id="chatbot-input"
                 class="chatbot-input"
                 placeholder="Ask about products, ₹ prices, cart, orders..."
                 autocomplete="off"
                 aria-label="Type your message">
          <button type="submit" id="chatbot-send-btn" class="chatbot-send-btn" aria-label="Send message">
            <i class="fa-solid fa-paper-plane"></i>
          </button>
        </form>
      </section>
    `;

    document.body.appendChild(root);

    document.getElementById('chatbot-launcher-btn').addEventListener('click', toggleChatWindow);
    document.getElementById('chatbot-close-btn').addEventListener('click', () => setChatOpen(false));
    document.getElementById('chatbot-clear-btn').addEventListener('click', clearChat);
    document.getElementById('chatbot-form').addEventListener('submit', handleChatSubmit);

    renderQuickSuggestions(DEFAULT_SUGGESTIONS);
    renderAllMessages();

    // Restore open state across page navigation if user had it open
    try {
      if (sessionStorage.getItem(STORAGE_OPEN_KEY) === 'true') {
        setChatOpen(true, false);
      }
    } catch (e) {
      // ignore
    }
  }

  function setChatOpen(isOpen, focusInput = true) {
    const win = document.getElementById('chatbot-window');
    const launcher = document.getElementById('chatbot-launcher-btn');
    if (!win || !launcher) return;

    win.classList.toggle('open', isOpen);
    win.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
    launcher.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    launcher.classList.toggle('is-open', isOpen);

    try {
      sessionStorage.setItem(STORAGE_OPEN_KEY, isOpen ? 'true' : 'false');
    } catch (e) {
      // ignore
    }

    if (isOpen) {
      scrollToBottom();
      if (focusInput) {
        setTimeout(() => {
          const inp = document.getElementById('chatbot-input');
          if (inp) inp.focus();
        }, 180);
      }
    }
  }

  function toggleChatWindow() {
    const win = document.getElementById('chatbot-window');
    if (!win) return;
    setChatOpen(!win.classList.contains('open'));
  }

  function renderQuickSuggestions(suggestions) {
    const bar = document.getElementById('chatbot-quick-bar');
    if (!bar) return;
    const list = Array.isArray(suggestions) && suggestions.length ? suggestions : DEFAULT_SUGGESTIONS;
    bar.innerHTML = list.map(label => `
      <button type="button" class="chatbot-chip" data-query="${escapeText(label)}">
        ${escapeText(label)}
      </button>
    `).join('');

    bar.querySelectorAll('.chatbot-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        if (isWaiting) return;
        const query = btn.getAttribute('data-query');
        if (query) sendUserMessage(query);
      });
    });
  }

  function renderAllMessages() {
    const container = document.getElementById('chatbot-messages');
    if (!container) return;

    container.innerHTML = chatHistory.map(msg => {
      const isUser = msg.role === 'user';
      const bodyHtml = isUser ? escapeText(msg.content) : formatAssistantMarkdown(msg.content);
      return `
        <div class="chatbot-msg-row ${isUser ? 'chatbot-msg-user' : 'chatbot-msg-bot'}">
          ${isUser ? '' : '<div class="chatbot-msg-avatar" aria-hidden="true"><i class="fa-solid fa-bag-shopping"></i></div>'}
          <div class="chatbot-bubble">${bodyHtml}</div>
        </div>
      `;
    }).join('');

    scrollToBottom();
  }

  function showTypingIndicator() {
    const container = document.getElementById('chatbot-messages');
    if (!container || document.getElementById('chatbot-typing-row')) return;
    const row = document.createElement('div');
    row.id = 'chatbot-typing-row';
    row.className = 'chatbot-msg-row chatbot-msg-bot';
    row.innerHTML = `
      <div class="chatbot-msg-avatar" aria-hidden="true"><i class="fa-solid fa-bag-shopping"></i></div>
      <div class="chatbot-bubble chatbot-typing-bubble" aria-label="Assistant is typing">
        <span></span><span></span><span></span>
      </div>
    `;
    container.appendChild(row);
    scrollToBottom();
  }

  function hideTypingIndicator() {
    const row = document.getElementById('chatbot-typing-row');
    if (row) row.remove();
  }

  function scrollToBottom() {
    const container = document.getElementById('chatbot-messages');
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }

  function clearChat() {
    chatHistory = [
      { role: 'assistant', content: WELCOME_MESSAGE, suggestions: DEFAULT_SUGGESTIONS }
    ];
    saveSessionState();
    renderAllMessages();
    renderQuickSuggestions(DEFAULT_SUGGESTIONS);
  }

  function handleChatSubmit(event) {
    event.preventDefault();
    if (isWaiting) return;
    const input = document.getElementById('chatbot-input');
    if (!input) return;
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    sendUserMessage(text);
  }

  async function sendUserMessage(text) {
    const trimmed = String(text || '').trim();
    if (!trimmed || isWaiting) return;

    isWaiting = true;
    const sendBtn = document.getElementById('chatbot-send-btn');
    if (sendBtn) sendBtn.disabled = true;

    const historyForApi = chatHistory.slice(-10).map(m => ({ role: m.role, content: m.content }));
    chatHistory.push({ role: 'user', content: trimmed });
    saveSessionState();
    renderAllMessages();
    showTypingIndicator();

    let replyObj = null;
    const canUseServer = window.location.protocol === 'http:' || window.location.protocol === 'https:';

    if (canUseServer) {
      try {
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'same-origin',
          body: JSON.stringify({
            message: trimmed,
            history: historyForApi,
            context: gatherClientContext()
          })
        });
        const data = await response.json();
        if (response.ok && data && data.reply) {
          replyObj = {
            reply: data.reply,
            suggestions: Array.isArray(data.suggestions) && data.suggestions.length ? data.suggestions : DEFAULT_SUGGESTIONS
          };
        }
      } catch (e) {
        // Use local grounded fallback seamlessly
      }
    }

    if (!replyObj) {
      // Small natural delay when using local fallback so typing animation is visible
      await new Promise(r => setTimeout(r, 380));
      replyObj = localGroundedFallback(trimmed);
    }

    hideTypingIndicator();
    chatHistory.push({
      role: 'assistant',
      content: replyObj.reply,
      suggestions: replyObj.suggestions
    });
    saveSessionState();
    renderAllMessages();
    if (replyObj.suggestions) {
      renderQuickSuggestions(replyObj.suggestions);
    }

    isWaiting = false;
    if (sendBtn) sendBtn.disabled = false;
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (isAdminPage()) return;
    loadSessionState();
    injectChatbotUI();
  });

  window.ShopEaseChatbot = {
    open: () => setChatOpen(true),
    close: () => setChatOpen(false),
    clear: clearChat,
    send: sendUserMessage
  };
})();
