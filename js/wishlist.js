/**
 * ShopEase - Wishlist Page Controller (wishlist.js)
 */

document.addEventListener('DOMContentLoaded', () => {
  renderWishlistPage();

  window.addEventListener('shopease:wishlist-updated', () => {
    renderWishlistPage();
  });
});

function renderWishlistPage() {
  const container = document.getElementById('wishlist-items-container');
  const emptyState = document.getElementById('wishlist-empty-state');
  const actionHeader = document.getElementById('wishlist-action-header');
  const countBadge = document.getElementById('wishlist-total-count');
  if (!container) return;

  const wishlist = getWishlist();

  if (countBadge) {
    countBadge.textContent = wishlist.length;
  }

  if (!wishlist || wishlist.length === 0) {
    if (emptyState) emptyState.style.display = 'block';
    if (actionHeader) actionHeader.style.display = 'none';
    container.innerHTML = '';
    return;
  }

  if (emptyState) emptyState.style.display = 'none';
  if (actionHeader) actionHeader.style.display = 'flex';

  let html = '';
  wishlist.forEach(id => {
    const product = getProductById(id);
    if (!product) return;

    const discount = getDiscountPercentage(product.originalPrice, product.sellingPrice);

    html += `
      <div class="col-lg-3 col-md-4 col-sm-6 mb-4" id="wishlist-col-${product.id}">
        <div class="card product-card h-100 border-0 shadow-sm rounded-4 overflow-hidden position-relative">
          ${discount > 0 ? `<span class="badge bg-danger position-absolute top-0 start-0 m-3 py-2 px-2 rounded-pill shadow-sm z-2 fw-semibold">-${discount}% OFF</span>` : ''}

          <button class="btn wishlist-toggle-btn position-absolute top-0 end-0 m-3 shadow-sm rounded-circle z-2 active" 
                  onclick="handleWishlistRemove(${product.id})" 
                  title="Remove from Wishlist">
            <i class="fa-solid fa-heart text-danger"></i>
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
              <span class="badge bg-light text-secondary text-uppercase fw-bold" style="font-size: 0.7rem;">
                ${escapeHTML(product.category)}
              </span>
              <span class="${product.stock <= 10 ? 'text-danger' : 'text-success'} fw-medium" style="font-size: 0.75rem;">
                ${product.stock <= 5 ? `Only ${product.stock} left` : 'In Stock'}
              </span>
            </div>

            <h5 class="card-title product-title fs-6 fw-bold mb-1">
              <a href="product.html?id=${product.id}" class="text-dark text-decoration-none text-truncate-2">
                ${escapeHTML(product.name)}
              </a>
            </h5>

            <div class="d-flex align-items-center mb-2 gap-1" style="font-size: 0.85rem;">
              <div class="d-flex gap-1">${renderStarRating(product.rating)}</div>
              <span class="text-muted ms-1">(${product.reviewCount})</span>
            </div>

            <div class="mt-auto pt-2 border-top">
              <div class="d-flex align-items-baseline gap-2 mb-3">
                <span class="selling-price fs-5 fw-bolder text-primary">${formatPrice(product.sellingPrice)}</span>
                ${product.originalPrice > product.sellingPrice ? `<span class="original-price text-muted text-decoration-line-through small">${formatPrice(product.originalPrice)}</span>` : ''}
              </div>

              <div class="d-grid gap-2">
                <button class="btn btn-primary btn-sm py-2 rounded-pill fw-semibold" 
                        onclick="handleMoveToCart(${product.id})">
                  <i class="fa-solid fa-bag-shopping me-1"></i> Move to Cart
                </button>
                <button class="btn btn-outline-danger btn-sm py-1 rounded-pill" 
                        onclick="handleWishlistRemove(${product.id})">
                  <i class="fa-regular fa-trash-can me-1"></i> Remove
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

function handleWishlistRemove(productId) {
  removeFromWishlist(productId);
  renderWishlistPage();
}

function handleMoveToCart(productId) {
  addToCart(productId, 1, false);
  removeFromWishlist(productId);
  const product = getProductById(productId);
  showToast('Moved to Cart', `"${product ? product.name : 'Item'}" moved to your shopping cart!`, 'success');
  renderWishlistPage();
}

function handleMoveAllToCart() {
  const wishlist = getWishlist();
  if (wishlist.length === 0) return;

  wishlist.forEach(id => {
    addToCart(id, 1, false);
  });
  saveWishlist([]);
  showToast('All Items Moved', 'All wishlist items have been added to your cart!', 'success');
  renderWishlistPage();
}

function handleClearWishlist() {
  if (confirm('Are you sure you want to clear your entire wishlist?')) {
    saveWishlist([]);
    showToast('Wishlist Cleared', 'All items removed from wishlist.', 'info');
    renderWishlistPage();
  }
}
