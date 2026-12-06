/**
 * ShopEase - Cart Page Controller (cart.js)
 */

let activeCoupon = null;

const COUPONS = {
  'SAVE10': { type: 'percent', value: 10, label: '10% Discount' },
  'WELCOME20': { type: 'percent', value: 20, label: '20% Welcome Offer' },
  'FREESHIP': { type: 'shipping', value: 100, label: 'Free Delivery' }
};

document.addEventListener('DOMContentLoaded', () => {
  renderCartPage();

  // Listen to cross-tab or cross-function updates
  window.addEventListener('shopease:cart-updated', () => {
    renderCartPage();
  });
});

function renderCartPage() {
  const container = document.getElementById('cart-items-container');
  const emptyState = document.getElementById('cart-empty-state');
  const summaryWrapper = document.getElementById('cart-summary-wrapper');
  if (!container) return;

  const cart = getCart();

  if (!cart || cart.length === 0) {
    if (emptyState) emptyState.style.display = 'block';
    if (summaryWrapper) summaryWrapper.style.display = 'none';
    container.innerHTML = '';
    return;
  }

  if (emptyState) emptyState.style.display = 'none';
  if (summaryWrapper) summaryWrapper.style.display = 'block';

  let html = '';
  cart.forEach(item => {
    const product = getProductById(item.productId);
    if (!product) return;

    const itemTotal = product.sellingPrice * item.quantity;

    html += `
      <div class="card mb-3 border-0 shadow-sm rounded-4 overflow-hidden cart-item-row" data-id="${product.id}">
        <div class="card-body p-3">
          <div class="row align-items-center g-3">
            <div class="col-auto">
              <a href="product.html?id=${product.id}">
                <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" class="cart-item-thumb" onerror="handleImageError(this)">
              </a>
            </div>
            
            <div class="col">
              <span class="badge bg-light text-secondary text-uppercase fw-semibold mb-1" style="font-size: 0.65rem;">
                ${escapeHTML(product.category)}
              </span>
              <h6 class="mb-1 fw-bold">
                <a href="product.html?id=${product.id}" class="text-dark text-decoration-none">
                  ${escapeHTML(product.name)}
                </a>
              </h6>
              <div class="text-primary fw-bold" style="font-size: 0.95rem;">
                ${formatPrice(product.sellingPrice)}
                ${product.originalPrice > product.sellingPrice ? `<span class="text-muted text-decoration-line-through small ms-1">${formatPrice(product.originalPrice)}</span>` : ''}
              </div>
            </div>

            <div class="col-auto">
              <div class="quantity-control">
                <button type="button" onclick="handleCartQtyChange(${product.id}, ${item.quantity - 1})" title="Decrease quantity">
                  <i class="fa-solid fa-minus fs-7"></i>
                </button>
                <input type="text" readonly value="${item.quantity}">
                <button type="button" onclick="handleCartQtyChange(${product.id}, ${item.quantity + 1})" title="Increase quantity">
                  <i class="fa-solid fa-plus fs-7"></i>
                </button>
              </div>
            </div>

            <div class="col-auto text-end" style="min-width: 90px;">
              <div class="fw-bolder fs-6 text-dark">${formatPrice(itemTotal)}</div>
              <button class="btn btn-link text-danger p-0 mt-1 small text-decoration-none" onclick="handleCartRemove(${product.id})" title="Remove item">
                <i class="fa-solid fa-trash-can me-1"></i> Remove
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
  calculateAndRenderSummary();
}

function handleCartQtyChange(productId, newQty) {
  updateCartQuantity(productId, newQty);
  renderCartPage();
}

function handleCartRemove(productId) {
  removeFromCart(productId);
  renderCartPage();
}

function handleClearCart() {
  if (confirm('Are you sure you want to clear your entire cart?')) {
    clearCart();
    renderCartPage();
    showToast('Cart Cleared', 'All items were removed from your cart.', 'info');
  }
}

function applyCoupon() {
  const input = document.getElementById('cart-coupon-input');
  if (!input) return;

  const code = input.value.trim().toUpperCase();
  if (!code) {
    showToast('Coupon Required', 'Please enter a coupon code.', 'warning');
    return;
  }

  if (COUPONS[code]) {
    activeCoupon = { code, ...COUPONS[code] };
    showToast('Promo Applied!', `Coupon "${code}" applied: ${activeCoupon.label}`, 'success');
    calculateAndRenderSummary();
  } else {
    showToast('Invalid Coupon', 'Code not recognized. Try "SAVE10" or "WELCOME20".', 'danger');
  }
}

function removeCoupon() {
  activeCoupon = null;
  calculateAndRenderSummary();
  showToast('Coupon Removed', 'Coupon discount removed.', 'info');
}

function calculateAndRenderSummary() {
  const subtotal = getCartSubtotal();
  const cartCount = getCartCount();

  let discount = 0;
  // Free Express Shipping on orders ₹5,000 or above, otherwise ₹924 standard shipping
  let shipping = subtotal >= 5000 || subtotal === 0 ? 0 : 924;

  if (activeCoupon) {
    if (activeCoupon.type === 'percent') {
      discount = (subtotal * activeCoupon.value) / 100;
    } else if (activeCoupon.type === 'shipping') {
      shipping = 0;
    }
  }

  const tax = subtotal > 0 ? (subtotal - discount) * 0.05 : 0;
  const total = Math.max(0, subtotal - discount + shipping + tax);

  const subtotalEl = document.getElementById('summary-subtotal');
  const countEl = document.getElementById('summary-count');
  const discountRow = document.getElementById('summary-discount-row');
  const discountEl = document.getElementById('summary-discount');
  const shippingEl = document.getElementById('summary-shipping');
  const taxEl = document.getElementById('summary-tax');
  const totalEl = document.getElementById('summary-total');
  const couponFeedbackEl = document.getElementById('coupon-applied-badge');

  if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
  if (countEl) countEl.textContent = cartCount;

  if (discountRow) {
    if (discount > 0) {
      discountRow.style.display = 'flex';
      discountEl.textContent = `-${formatPrice(discount)}`;
    } else {
      discountRow.style.display = 'none';
    }
  }

  if (couponFeedbackEl) {
    if (activeCoupon) {
      couponFeedbackEl.innerHTML = `
        <div class="alert alert-success d-flex justify-content-between align-items-center py-2 px-3 mt-2 mb-0 small">
          <span><i class="fa-solid fa-tag me-1"></i> <strong>${activeCoupon.code}</strong> (${activeCoupon.label})</span>
          <button type="button" class="btn-close btn-close-sm" onclick="removeCoupon()" aria-label="Remove coupon"></button>
        </div>
      `;
    } else {
      couponFeedbackEl.innerHTML = '';
    }
  }

  if (shippingEl) {
    shippingEl.innerHTML = shipping === 0 ? '<span class="text-success fw-bold">FREE</span>' : formatPrice(shipping);
  }
  if (taxEl) taxEl.textContent = formatPrice(tax);
  if (totalEl) totalEl.textContent = formatPrice(total);
}
