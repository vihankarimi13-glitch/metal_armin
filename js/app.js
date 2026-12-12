/* ========================================
   مصنوعات فلزی آرمین - App Logic
   ======================================== */

const CART_KEY = 'armin_cart';

// ---------- Products Database ----------
const PRODUCTS = {
  1: {
    id: 1,
    name: 'چهارپایه ۲۰ سانتی',
    price: 710000,
    oldPrice: null,
    image: 'images/stool-20a.jpg',
    gallery: ['images/stool-20a.jpg', 'images/stool-20b.jpg'],
    color: 'نقره‌ای چکشی',
    colors: ['نقره‌ای چکشی'],
    category: 'industrial',
    features: ["footrest"],
    height: 20,
    rating: 5,
    reviews: 20,
    stock: 15,
    desc: 'محصول فلزی آرمین — چهارپایه ۲۰ سانتی'
  },
  2: {
    id: 2,
    name: 'چهارپایه ۵۰ سانتی',
    price: 1340000,
    oldPrice: null,
    image: 'images/stool-50.jpg',
    gallery: ['images/stool-50.jpg'],
    color: 'نقره‌ای چکشی',
    colors: ['نقره‌ای چکشی'],
    category: 'industrial',
    features: ["footrest"],
    height: 50,
    rating: 5,
    reviews: 20,
    stock: 15,
    desc: 'محصول فلزی آرمین — چهارپایه ۵۰ سانتی'
  },
  3: {
    id: 3,
    name: 'چهارپایه ۷۰ سانتی',
    price: 1520000,
    oldPrice: null,
    image: 'images/stool-70.jpg',
    gallery: ['images/stool-70.jpg'],
    color: 'نقره‌ای چکشی',
    colors: ['نقره‌ای چکشی'],
    category: 'counter',
    features: ["footrest"],
    height: 70,
    rating: 5,
    reviews: 20,
    stock: 15,
    desc: 'محصول فلزی آرمین — چهارپایه ۷۰ سانتی'
  },
  4: {
    id: 4,
    name: 'چهارپایه یک متری',
    price: 1920000,
    oldPrice: null,
    image: 'images/stool-100a.jpg',
    gallery: ['images/stool-100a.jpg', 'images/stool-100b.jpg'],
    color: 'نقره‌ای چکشی',
    colors: ['نقره‌ای چکشی'],
    category: 'counter',
    features: ["footrest"],
    height: 100,
    rating: 5,
    reviews: 20,
    stock: 15,
    desc: 'محصول فلزی آرمین — چهارپایه یک متری'
  },
  5: {
    id: 5,
    name: 'اجاق گاز ۲۵در۲۵',
    price: 1300000,
    oldPrice: null,
    image: 'images/gas-25a.jpg',
    gallery: ['images/gas-25a.jpg', 'images/gas-25b.jpg'],
    color: 'نقره‌ای چکشی',
    colors: ['نقره‌ای چکشی'],
    category: 'kitchen',
    features: [],
    height: 15,
    rating: 5,
    reviews: 20,
    stock: 15,
    desc: 'محصول فلزی آرمین — اجاق گاز ۲۵در۲۵'
  },
  6: {
    id: 6,
    name: 'اجاق گاز ۳۰در۳۰',
    price: 1560000,
    oldPrice: null,
    image: 'images/gas-30.jpg',
    gallery: ['images/gas-30.jpg'],
    color: 'نقره‌ای چکشی',
    colors: ['نقره‌ای چکشی'],
    category: 'kitchen',
    features: [],
    height: 15,
    rating: 5,
    reviews: 20,
    stock: 15,
    desc: 'محصول فلزی آرمین — اجاق گاز ۳۰در۳۰'
  },
  7: {
    id: 7,
    name: 'اجاق گاز ۳۵در۳۵',
    price: 1800000,
    oldPrice: null,
    image: 'images/gas-35a.jpg',
    gallery: ['images/gas-35a.jpg', 'images/gas-35b.jpg'],
    color: 'نقره‌ای چکشی',
    colors: ['نقره‌ای چکشی'],
    category: 'kitchen',
    features: [],
    height: 18,
    rating: 5,
    reviews: 20,
    stock: 15,
    desc: 'محصول فلزی آرمین — اجاق گاز ۳۵در۳۵'
  },
  8: {
    id: 8,
    name: 'جاکفشی ۳ طبقه',
    price: 1300000,
    oldPrice: null,
    image: 'images/rack-3.jpg',
    gallery: ['images/rack-3.jpg'],
    color: 'نقره‌ای چکشی',
    colors: ['نقره‌ای چکشی'],
    category: 'industrial',
    features: [],
    height: 45,
    rating: 5,
    reviews: 20,
    stock: 15,
    desc: 'محصول فلزی آرمین — جاکفشی ۳ طبقه'
  },
  9: {
    id: 9,
    name: 'جاکفشی ۵ طبقه',
    price: 1870000,
    oldPrice: null,
    image: 'images/rack-5.jpg',
    gallery: ['images/rack-5.jpg'],
    color: 'نقره‌ای چکشی',
    colors: ['نقره‌ای چکشی'],
    category: 'industrial',
    features: [],
    height: 90,
    rating: 5,
    reviews: 20,
    stock: 15,
    desc: 'محصول فلزی آرمین — جاکفشی ۵ طبقه'
  },
};

// Load admin overrides from localStorage
(function loadAdminProducts() {
  try {
    const raw = localStorage.getItem('armin_products_v1');
    if (!raw) return;
    const data = JSON.parse(raw);
    if (data && typeof data === 'object') {
      Object.keys(data).forEach(k => {
        const id = parseInt(k, 10);
        if (data[k] && data[k].name) PRODUCTS[id] = data[k];
      });
    }
  } catch (e) { console.warn('admin products load failed', e); }
})();


// ---------- Cart Helpers ----------
function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const cart = getCart();
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('.cart-badge').forEach(el => {
    el.textContent = total;
    el.style.display = total > 0 ? 'flex' : 'none';
  });
}

function addToCart(productId, qty = 1, color = null) {
  productId = parseInt(productId, 10);
  const product = PRODUCTS[productId];
  if (!product) return;

  const cart = getCart();
  const existing = cart.find(i => i.id === productId && i.color === (color || product.color));

  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      id: productId,
      name: product.name,
      price: product.price,
      oldPrice: product.oldPrice,
      image: product.image,
      color: color || product.color,
      qty: qty
    });
  }

  saveCart(cart);
  updateCartBadge();
  showToast('به سبد خرید اضافه شد ✓');
}

function removeFromCart(productId, color) {
  let cart = getCart();
  cart = cart.filter(i => !(i.id === productId && i.color === color));
  saveCart(cart);
  updateCartBadge();
  if (typeof renderCartPage === 'function') renderCartPage();
}

function updateQty(productId, color, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId && i.color === color);
  if (!item) return;

  item.qty += delta;
  if (item.qty < 1) {
    removeFromCart(productId, color);
    return;
  }
  saveCart(cart);
  updateCartBadge();
  if (typeof renderCartPage === 'function') renderCartPage();
}

// ---------- Toast ----------
function showToast(message) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'fixed bottom-6 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-6 py-3 rounded-xl text-sm font-medium shadow-2xl z-[9999] transition-all duration-300 opacity-0 pointer-events-none';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.style.opacity = '1';
  toast.style.transform = 'translate(-50%, 0)';
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translate(-50%, 20px)';
  }, 2500);
}

// ---------- Format Price ----------
function formatPrice(n) {
  if (n == null || isNaN(n)) return '۰';
  return Number(n).toLocaleString('fa-IR');
}

// ---------- Search ----------
function initSearch() {
  function doSearch(input) {
    const q = (input?.value || '').trim();
    const onProducts = !!document.getElementById('products-grid');
    if (onProducts) {
      filterProducts();
    } else if (q) {
      window.location.href = `products.html?q=${encodeURIComponent(q)}`;
    }
  }

  document.querySelectorAll('.search-input').forEach(input => {
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        doSearch(input);
      }
    });
    // live filter when already on products page
    input.addEventListener('input', () => {
      if (document.getElementById('products-grid')) filterProducts();
    });
  });

  // search icon / button
  document.querySelectorAll('.search-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = btn.closest('div')?.querySelector('.search-input') || document.querySelector('.search-input');
      doSearch(input);
    });
  });

  const params = new URLSearchParams(window.location.search);
  const q = params.get('q');
  if (q) {
    document.querySelectorAll('.search-input').forEach(i => i.value = q);
    if (document.getElementById('products-grid')) filterProducts();
  }
}

// ---------- Filters (products page) ----------
function filterProducts() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  const checkedCats = [...document.querySelectorAll('.filter-cat:checked')].map(c => c.value);
  const checkedFeatures = [...document.querySelectorAll('.filter-feature:checked')].map(c => c.value);
  const checkedHeights = [...document.querySelectorAll('.filter-height:checked')].map(c => c.value);
  const minPrice = parseInt(document.getElementById('min-price')?.value) || 0;
  const maxPrice = parseInt(document.getElementById('max-price')?.value) || 999999999;
  const searchQ = (document.querySelector('.search-input')?.value || '').trim().toLowerCase();
  const sort = document.getElementById('sort-select')?.value || 'bestseller';

  // category: if only "all" or nothing meaningful
  const cats = checkedCats.filter(c => c !== 'all');
  const useAll = checkedCats.includes('all') && cats.length === 0 || checkedCats.length === 0;

  let items = [...grid.querySelectorAll('[data-product-id]')];

  items.forEach(card => {
    const id = parseInt(card.dataset.productId, 10);
    const p = PRODUCTS[id];
    if (!p) { card.dataset.filtered = '1'; card.style.display = 'none'; return; }

    let show = true;

    if (!useAll && cats.length && !cats.includes(p.category)) show = false;

    if (typeof selectedColors !== 'undefined' && selectedColors.length) {
      if (!selectedColors.some(cc => (p.color || '').includes(cc) || (p.colors || []).some(x => x.includes(cc)))) show = false;
    }

    if (p.price < minPrice || p.price > maxPrice) show = false;

    if (searchQ && !(p.name + ' ' + (p.desc || '')).toLowerCase().includes(searchQ)) show = false;

    // features
    if (checkedFeatures.length) {
      const pf = p.features || [];
      if (checkedFeatures.includes('foldable') && !pf.includes('foldable')) show = false;
      if (checkedFeatures.includes('backrest') && !pf.includes('backrest')) show = false;
      if (checkedFeatures.includes('footrest') && !pf.includes('footrest')) show = false;
      if (checkedFeatures.includes('adjustable') && !pf.includes('adjustable')) show = false;
    }

    // height ranges
    if (checkedHeights.length && p.height > 0) {
      let ok = false;
      checkedHeights.forEach(h => {
        if (h === '0-45' && p.height > 0 && p.height < 45) ok = true;
        if (h === '45-60' && p.height >= 45 && p.height < 60) ok = true;
        if (h === '60-75' && p.height >= 60 && p.height < 75) ok = true;
        if (h === '75-90' && p.height >= 75 && p.height <= 90) ok = true;
        if (h === '90+' && p.height > 90) ok = true;
        if (h === '90+' && p.height > 90) ok = true;
      });
      if (!ok) show = false;
    }

    card.dataset.filtered = show ? '0' : '1';
    card.style.display = show ? '' : 'none';
  });

  const visible = items.filter(c => c.dataset.filtered !== '1');
  visible.sort((a, b) => {
    const pa = PRODUCTS[parseInt(a.dataset.productId, 10)];
    const pb = PRODUCTS[parseInt(b.dataset.productId, 10)];
    if (sort === 'price-asc') return pa.price - pb.price;
    if (sort === 'price-desc') return pb.price - pa.price;
    if (sort === 'newest') return pb.id - pa.id;
    if (sort === 'discount') {
      const da = pa.oldPrice ? (pa.oldPrice - pa.price) / pa.oldPrice : 0;
      const db = pb.oldPrice ? (pb.oldPrice - pb.price) / pb.oldPrice : 0;
      return db - da;
    }
    return (pb.reviews || 0) - (pa.reviews || 0);
  });
  visible.forEach(c => grid.appendChild(c));

  const countEl = document.getElementById('product-count');
  if (countEl) countEl.textContent = visible.length + ' کالا';

  const emptyEl = document.getElementById('no-results');
  if (emptyEl) emptyEl.classList.toggle('hidden', visible.length > 0);

  currentPage = 1;
  if (typeof applyPagination === 'function') applyPagination();
}

// ---------- Product Detail Page ----------
function initProductPage() {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id') || '1', 10);
  const product = PRODUCTS[id];
  if (!product) return;

  // Quantity controls
  let qty = 1;
  const qtyEl = document.getElementById('product-qty');
  const minusBtn = document.getElementById('qty-minus');
  const plusBtn = document.getElementById('qty-plus');

  if (minusBtn) {
    minusBtn.addEventListener('click', () => {
      if (qty > 1) { qty--; if (qtyEl) qtyEl.textContent = qty; }
    });
  }
  if (plusBtn) {
    plusBtn.addEventListener('click', () => {
      qty++; if (qtyEl) qtyEl.textContent = qty;
    });
  }

  // Color select
  let selectedColor = product.color;
  document.querySelectorAll('.color-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.color-btn').forEach(b => {
        b.classList.remove('ring-2', 'ring-digi-red', 'ring-offset-2');
        b.classList.add('border-2', 'border-gray-200');
      });
      btn.classList.add('ring-2', 'ring-digi-red', 'ring-offset-2');
      btn.classList.remove('border-2', 'border-gray-200');
      selectedColor = btn.dataset.color || product.color;
      const colorLabel = document.getElementById('selected-color');
      if (colorLabel) colorLabel.textContent = selectedColor;
    });
  });

  // Add to cart
  const addBtn = document.getElementById('add-to-cart-btn');
  if (addBtn) {
    addBtn.addEventListener('click', () => {
      addToCart(parseInt(id), qty, selectedColor);
    });
  }

  // Wishlist (just toast for now)
  document.querySelectorAll('.wishlist-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const params = new URLSearchParams(window.location.search);
      const id = params.get('id') || btn.dataset.id;
      let w = [];
      try { w = JSON.parse(localStorage.getItem('armin_wishlist') || '[]'); } catch {}
      if (!w.includes(id)) { w.push(id); localStorage.setItem('armin_wishlist', JSON.stringify(w)); showToast('به علاقه‌مندی‌ها اضافه شد ♥'); }
      else showToast('قبلاً در علاقه‌مندی‌هاست');
    });
  });
}

// ---------- Cart Page ----------
function renderCartPage() {
  const container = document.getElementById('cart-items');
  const emptyEl = document.getElementById('cart-empty');
  const summaryEl = document.getElementById('cart-summary');
  if (!container) return;

  const cart = getCart();

  if (cart.length === 0) {
    container.innerHTML = '';
    if (emptyEl) emptyEl.classList.remove('hidden');
    if (summaryEl) summaryEl.classList.add('hidden');
    return;
  }

  if (emptyEl) emptyEl.classList.add('hidden');
  if (summaryEl) summaryEl.classList.remove('hidden');

  let totalOld = 0;
  let totalNew = 0;

  container.innerHTML = cart.map(item => {
    totalNew += item.price * item.qty;
    totalOld += (item.oldPrice || item.price) * item.qty;
    return `
      <div class="bg-white rounded-2xl border border-gray-100 p-5 flex gap-5">
        <a href="product.html?id=${item.id}" class="w-28 h-28 flex-shrink-0 rounded-xl overflow-hidden bg-gray-50">
          <img src="${item.image}" class="w-full h-full object-cover" alt="">
        </a>
        <div class="flex-1">
          <div class="flex justify-between">
            <div>
              <a href="product.html?id=${item.id}" class="font-medium hover:text-digi-red transition">${item.name}</a>
              <div class="text-sm text-gray-500 mt-1">رنگ: ${item.color}</div>
            </div>
            <button onclick="removeFromCart(${item.id}, '${item.color}')" class="text-gray-400 hover:text-red-500 text-sm">حذف</button>
          </div>
          <div class="flex items-center justify-between mt-4">
            <div class="flex items-center gap-2">
              <button onclick="updateQty(${item.id}, '${item.color}', -1)" class="w-8 h-8 rounded-lg border border-gray-200 hover:bg-gray-100">−</button>
              <span class="w-8 text-center font-medium">${item.qty}</span>
              <button onclick="updateQty(${item.id}, '${item.color}', 1)" class="w-8 h-8 rounded-lg border border-gray-200 hover:bg-gray-100">+</button>
            </div>
            <div class="text-left">
              ${item.oldPrice ? `<div class="text-xs text-gray-400 line-through">${formatPrice(item.oldPrice * item.qty)}</div>` : ''}
              <div class="font-bold text-digi-red">${formatPrice(item.price * item.qty)} تومان</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  const discount = totalOld - totalNew;
  const countEl = document.getElementById('cart-count-label');
  if (countEl) countEl.textContent = `(${cart.reduce((s, i) => s + i.qty, 0)} کالا)`;

  const elOld = document.getElementById('sum-old');
  const elDiscount = document.getElementById('sum-discount');
  const elFinal = document.getElementById('sum-final');
  const dicePct = (typeof getActiveDicePercent === 'function') ? getActiveDicePercent() : 0;
  const diceOff = dicePct ? Math.round(totalNew * dicePct / 100) : 0;
  const afterDice = totalNew - diceOff;
  const shipInfo = (typeof updateFreeShipUI === 'function') ? updateFreeShipUI(afterDice) : { shipping: 0 };
  const shipping = shipInfo.shipping || 0;
  const elShip = document.getElementById('sum-shipping');
  if (elShip) {
    if (shipping === 0) {
      elShip.textContent = 'رایگان';
      elShip.className = 'text-green-600 font-bold';
    } else {
      elShip.textContent = formatPrice(shipping) + ' تومان';
      elShip.className = 'text-gray-700';
    }
  }
  if (elOld) elOld.textContent = formatPrice(totalOld) + ' تومان';
  if (elDiscount) elDiscount.textContent = formatPrice(discount + diceOff) + ' تومان';
  if (elFinal) elFinal.textContent = formatPrice(afterDice + shipping) + ' تومان';
  let diceRow = document.getElementById('dice-discount-row');
  if (dicePct && diceOff) {
    if (!diceRow) {
      const host = elDiscount ? elDiscount.closest('.space-y-2, .space-y-3, dl, .text-sm') : null;
      // inject near discount label if possible
      const finalEl = document.getElementById('cart-final') || elFinal;
      if (finalEl && finalEl.parentElement) {
        diceRow = document.createElement('div');
        diceRow.id = 'dice-discount-row';
        diceRow.className = 'flex justify-between text-sm text-emerald-600 font-medium';
        finalEl.parentElement.insertBefore(diceRow, finalEl);
      }
    }
    if (diceRow) diceRow.innerHTML = `<span>تخفیف تاس (${dicePct}٪)</span><span>- ${formatPrice(diceOff)} تومان</span>`;
  } else if (diceRow) {
    diceRow.remove();
  }
}

// ---------- Checkout Button ----------
function initCheckout() {
  const btn = document.getElementById('checkout-btn');
  if (btn) {
    btn.addEventListener('click', () => {
      const cart = getCart();
      if (cart.length === 0) {
        showToast('سبد خرید خالی است');
        return;
      }
      const sub = cart.reduce((s, i) => s + i.price * i.qty, 0);
      const dicePct = (typeof getActiveDicePercent === 'function') ? getActiveDicePercent() : 0;
      const diceOff = dicePct ? Math.round(sub * dicePct / 100) : 0;
      const finalPay = sub - diceOff;
      const qty = cart.reduce((s, i) => s + (i.qty || 0), 0);
      showToast('در حال ثبت سفارش' + (dicePct ? ` با ${dicePct}٪ تخفیف تاس` : '') + '...');
      setTimeout(() => {
        // record order for admin
        try {
          const u = (typeof getLoggedUser === 'function') ? getLoggedUser() : null;
          const orders = JSON.parse(localStorage.getItem('armin_orders_v1') || '[]');
          orders.push({
            id: 'ORD-' + Date.now().toString(36).toUpperCase(),
            date: new Date().toLocaleString('fa-IR'),
            name: (u && u.name) || 'مهمان',
            phone: (u && u.mobile) || '',
            items: cart.map(i => ({ id: i.id, name: i.name, qty: i.qty, price: i.price })),
            subtotal: sub,
            dicePercent: dicePct,
            diceDiscount: diceOff,
            total: finalPay,
            at: Date.now()
          });
          localStorage.setItem('armin_orders_v1', JSON.stringify(orders));
        } catch (e) {}
        if (typeof onProductsPurchased === 'function') onProductsPurchased(qty);
        // free shipping progress + consume credit if used
        try {
          const sub = cart.reduce((s, i) => s + i.price * i.qty, 0);
          const dicePct2 = (typeof getActiveDicePercent === 'function') ? getActiveDicePercent() : 0;
          const after = sub - (dicePct2 ? Math.round(sub * dicePct2 / 100) : 0);
          const shipCost = (typeof getShippingCost === 'function') ? getShippingCost(after) : 0;
          if (shipCost === 0 && typeof hasFreeShippingCredit === 'function' && hasFreeShippingCredit() && after < 2000000) {
            if (typeof consumeFreeShippingCredit === 'function') consumeFreeShippingCredit();
          }
          if (typeof addPurchaseProgress === 'function') addPurchaseProgress(qty);
        } catch (e) {}
        if (typeof markDiceUsed === 'function') markDiceUsed();
        localStorage.removeItem(CART_KEY);
        updateCartBadge();
        if (typeof renderCartPage === 'function') renderCartPage();
        showToast(dicePct
          ? `سفارش ثبت شد ✓ تخفیف ${dicePct}٪ (${diceOff.toLocaleString('fa-IR')} تومان) اعمال شد`
          : 'سفارش با موفقیت ثبت شد ✓');
      }, 900);
    });
  }
}

// ---------- Quick Add buttons on listing ----------
function initQuickAdd() {
  document.querySelectorAll('.quick-add-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      addToCart(id, 1);
    });
  });
}

// ---------- Category filter links ----------
function initCategoryLinks() {
  document.querySelectorAll('[data-category]').forEach(link => {
    link.addEventListener('click', e => {
      // already handled by href to products.html?cat=...
    });
  });

  // On products page, apply category from URL
  const params = new URLSearchParams(window.location.search);
  const cat = params.get('cat');
  if (cat) {
    const checkbox = document.querySelector(`.filter-cat[value="${cat}"]`);
    if (checkbox) {
      document.querySelectorAll('.filter-cat').forEach(c => c.checked = false);
      checkbox.checked = true;
      filterProducts();
    }
  }
}

// ---------- Newsletter ----------
function initNewsletter() {
  const btn = document.getElementById('newsletter-btn');
  const input = document.getElementById('newsletter-input');
  if (btn && input) {
    btn.addEventListener('click', () => {
      if (input.value.trim()) {
        showToast('عضویت شما با موفقیت ثبت شد ✓');
        input.value = '';
      } else {
        showToast('لطفاً ایمیل خود را وارد کنید');
      }
    });
  }
}

// ---------- Login button ----------
function initLogin() {
  // links go to register.html — no toast
}


// ---------- Hero Slider ----------
function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  if (!slides.length) return;

  let current = 0;
  let timer = null;

  function goTo(n) {
    slides.forEach((s, i) => {
      s.style.opacity = i === n ? '1' : '0';
      s.style.pointerEvents = i === n ? 'auto' : 'none';
    });
    dots.forEach((d, i) => {
      d.classList.toggle('bg-white', i === n);
      d.classList.toggle('bg-white/50', i !== n);
    });
    current = n;
  }

  function next() { goTo((current + 1) % slides.length); }
  function prev() { goTo((current - 1 + slides.length) % slides.length); }

  document.getElementById('hero-next')?.addEventListener('click', () => { next(); resetTimer(); });
  document.getElementById('hero-prev')?.addEventListener('click', () => { prev(); resetTimer(); });
  dots.forEach(d => d.addEventListener('click', () => { goTo(+d.dataset.dot); resetTimer(); }));

  function resetTimer() {
    clearInterval(timer);
    timer = setInterval(next, 4500);
  }
  resetTimer();
  goTo(0);
}

// ---------- Amazing countdown ----------
function initAmazingTimer() {
  const hEl = document.getElementById('t-h');
  const mEl = document.getElementById('t-m');
  const sEl = document.getElementById('t-s');
  if (!hEl) return;

  // end in ~12h from now (resets each day-ish for demo)
  let total = (typeof window.__amazingSeconds === "number" ? window.__amazingSeconds : (12 * 3600)) + 34 * 60 + 56;

  function tick() {
    if (total <= 0) total = 12 * 3600;
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    hEl.textContent = h.toLocaleString('fa-IR').padStart(2, '۰');
    mEl.textContent = m.toLocaleString('fa-IR').padStart(2, '۰');
    sEl.textContent = s.toLocaleString('fa-IR').padStart(2, '۰');
    // simpler without pad issues
    hEl.textContent = String(h).padStart(2, '0');
    mEl.textContent = String(m).padStart(2, '0');
    sEl.textContent = String(s).padStart(2, '0');
    total--;
  }
  tick();
  setInterval(tick, 1000);
}



// ---------- Support widget ----------
function initSupport() {
  const fab = document.getElementById('support-fab');
  const panel = document.getElementById('support-panel');
  const close = document.getElementById('support-close');
  if (!fab || !panel || fab.dataset.bound === '1') return;
  fab.dataset.bound = '1';
  fab.addEventListener('click', (e) => {
    e.stopPropagation();
    panel.classList.toggle('hidden');
  });
  close?.addEventListener('click', (e) => {
    e.stopPropagation();
    panel.classList.add('hidden');
  });
  document.addEventListener('click', (e) => {
    if (!panel.classList.contains('hidden') && !panel.contains(e.target) && e.target !== fab && !fab.contains(e.target)) {
      panel.classList.add('hidden');
    }
  });
}


// ---------- Pagination ----------
let currentPage = 1;
const PER_PAGE = 6;

function applyPagination() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  // only cards that are not filtered out
  const cards = [...grid.querySelectorAll('[data-product-id]')];
  const visible = cards.filter(c => c.dataset.filtered !== '1');
  const totalPages = Math.max(1, Math.ceil(visible.length / PER_PAGE));
  if (currentPage > totalPages) currentPage = totalPages;

  visible.forEach((card, i) => {
    const start = (currentPage - 1) * PER_PAGE;
    const end = start + PER_PAGE;
    card.style.display = (i >= start && i < end) ? '' : 'none';
  });
  // keep filtered ones hidden
  cards.filter(c => c.dataset.filtered === '1').forEach(c => { c.style.display = 'none'; });

  // update buttons
  document.querySelectorAll('.page-btn').forEach(btn => {
    const p = btn.dataset.page;
    if (p === 'prev' || p === 'next') {
      btn.classList.remove('bg-digi-red', 'text-white');
      btn.classList.add('border', 'border-gray-200');
      return;
    }
    const num = parseInt(p, 10);
    if (num === currentPage) {
      btn.classList.add('bg-digi-red', 'text-white');
      btn.classList.remove('border', 'border-gray-200', 'hover:bg-gray-100');
    } else {
      btn.classList.remove('bg-digi-red', 'text-white');
      btn.classList.add('border', 'border-gray-200', 'hover:bg-gray-100');
    }
    // hide page buttons beyond total
    if (num > totalPages) btn.style.display = 'none';
    else btn.style.display = '';
  });
}

function initPagination() {
  document.querySelectorAll('.page-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = btn.dataset.page;
      const grid = document.getElementById('products-grid');
      if (!grid) return;
      const visibleCount = [...grid.querySelectorAll('[data-product-id]')].filter(c => c.dataset.filtered !== '1').length;
      const totalPages = Math.max(1, Math.ceil(visibleCount / PER_PAGE));

      if (p === 'prev') currentPage = Math.max(1, currentPage - 1);
      else if (p === 'next') currentPage = Math.min(totalPages, currentPage + 1);
      else currentPage = parseInt(p, 10) || 1;

      applyPagination();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
  applyPagination();
}

// ---------- Color filter buttons ----------
let selectedColors = [];
function initColorFilters() {
  document.querySelectorAll('.color-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const color = btn.dataset.color;
      if (selectedColors.includes(color)) {
        selectedColors = selectedColors.filter(c => c !== color);
        btn.classList.remove('ring-2', 'ring-digi-red', 'ring-offset-1');
        btn.classList.add('border-2', 'border-gray-200');
      } else {
        selectedColors.push(color);
        btn.classList.add('ring-2', 'ring-digi-red', 'ring-offset-1');
        btn.classList.remove('border-2', 'border-gray-200');
      }
      filterProducts();
    });
  });
}



// ---------- Reviews ----------
function getReviewsKey(productId) {
  return 'armin_reviews_' + productId;
}

function loadUserReviews(productId) {
  try {
    return JSON.parse(localStorage.getItem(getReviewsKey(productId))) || [];
  } catch { return []; }
}

function saveUserReview(productId, review) {
  const list = loadUserReviews(productId);
  list.unshift(review);
  localStorage.setItem(getReviewsKey(productId), JSON.stringify(list));
}

function renderUserReviews(productId) {
  const listEl = document.getElementById('reviews-list');
  if (!listEl) return;
  const userReviews = loadUserReviews(productId);
  // remove previously injected user reviews
  listEl.querySelectorAll('.user-review').forEach(el => el.remove());
  const colors = ['bg-digi-red/10 text-digi-red', 'bg-blue-100 text-blue-600', 'bg-green-100 text-green-600', 'bg-purple-100 text-purple-600'];
  userReviews.forEach((r, i) => {
    const initial = (r.name || 'ک')[0];
    const stars = '★'.repeat(r.stars) + '☆'.repeat(5 - r.stars);
    const div = document.createElement('div');
    div.className = 'border-b border-gray-100 pb-5 user-review';
    div.innerHTML = `
      <div class="flex items-center gap-3 mb-2">
        <div class="w-9 h-9 ${colors[i % colors.length]} rounded-full flex items-center justify-center font-bold text-sm">${initial}</div>
        <div>
          <div class="font-medium text-sm">${r.name}</div>
          <div class="flex text-yellow-400 text-xs">${stars}</div>
        </div>
        <span class="text-xs text-gray-400 mr-auto">همین الان</span>
      </div>
      <p class="text-sm text-gray-600 leading-7">${r.text}</p>
    `;
    listEl.insertBefore(div, listEl.firstChild);
  });
}

function initReviewForm() {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get('id') || '1';
  let selectedStars = 0;

  document.querySelectorAll('.star-pick').forEach(star => {
    star.addEventListener('click', () => {
      selectedStars = parseInt(star.dataset.star, 10);
      document.querySelectorAll('.star-pick').forEach(s => {
        const n = parseInt(s.dataset.star, 10);
        s.classList.toggle('text-yellow-400', n <= selectedStars);
        s.classList.toggle('text-gray-300', n > selectedStars);
      });
    });
  });

  const btn = document.getElementById('review-submit');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const name = (document.getElementById('review-name')?.value || '').trim();
    const text = (document.getElementById('review-text')?.value || '').trim();
    if (!name) { showToast('لطفاً نام خود را وارد کنید'); return; }
    if (!text) { showToast('لطفاً متن نظر را بنویسید'); return; }
    if (!selectedStars) { showToast('لطفاً امتیاز بدهید'); return; }

    saveUserReview(productId, { name, text, stars: selectedStars, at: Date.now() });
    document.getElementById('review-name').value = '';
    document.getElementById('review-text').value = '';
    selectedStars = 0;
    document.querySelectorAll('.star-pick').forEach(s => {
      s.classList.add('text-gray-300');
      s.classList.remove('text-yellow-400');
    });
    renderUserReviews(productId);
    showToast('نظر شما ثبت شد ✓');
  });

  renderUserReviews(productId);
}


function initCategoryFilters() {
  document.querySelectorAll('.filter-cat').forEach(cb => {
    cb.addEventListener('change', () => {
      if (cb.value === 'all' && cb.checked) {
        document.querySelectorAll('.filter-cat').forEach(c => { if (c.value !== 'all') c.checked = false; });
      } else if (cb.value !== 'all' && cb.checked) {
        const allCb = document.querySelector('.filter-cat[value="all"]');
        if (allCb) allCb.checked = false;
      }
      // if nothing checked, check all
      if (![...document.querySelectorAll('.filter-cat:checked')].length) {
        const allCb = document.querySelector('.filter-cat[value="all"]');
        if (allCb) allCb.checked = true;
      }
      filterProducts();
    });
  });
}


function initMobileFilters() {
  const toggle = document.getElementById('filter-toggle');
  const aside = document.getElementById('filters-aside');
  toggle?.addEventListener('click', () => {
    aside?.classList.toggle('hidden');
  });
  function clearAll() {
    document.querySelectorAll('.filter-cat').forEach(c => { c.checked = c.value === 'all'; });
    document.querySelectorAll('.filter-feature, .filter-height').forEach(c => c.checked = false);
    selectedColors = [];
    document.querySelectorAll('.color-filter-btn').forEach(b => {
      b.classList.remove('ring-2', 'ring-digi-red', 'ring-offset-1');
      b.classList.add('border-2', 'border-gray-200');
    });
    const min = document.getElementById('min-price');
    const max = document.getElementById('max-price');
    if (min) min.value = '';
    if (max) max.value = '';
    filterProducts();
  }
  document.getElementById('clear-filters')?.addEventListener('click', clearAll);
  document.getElementById('clear-filters-side')?.addEventListener('click', clearAll);
  document.querySelectorAll('.filter-feature, .filter-height').forEach(el => {
    el.addEventListener('change', filterProducts);
  });
}


function renderProductsGrid() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;
  const list = Object.values(PRODUCTS).sort((a, b) => a.id - b.id);
  grid.innerHTML = list.map(p => {
    const old = p.oldPrice ? `<div class="text-xs text-gray-400 line-through">${formatPrice(p.oldPrice)}</div>` : '';
    const disc = p.oldPrice ? `<span class="absolute top-2 right-2 bg-digi-red text-white text-xs font-bold px-2 py-0.5 rounded-lg">٪${Math.round((1 - p.price / p.oldPrice) * 100)}</span>` : '';
    return `<a href="product.html?id=${p.id}" data-product-id="${p.id}" class="product-card bg-white rounded-2xl overflow-hidden border border-gray-100">
      <div class="relative aspect-square bg-white">
        <img src="${p.image}" class="w-full h-full object-contain p-3" alt="${p.name}" loading="lazy">${disc}
      </div>
      <div class="p-3">
        <h3 class="text-sm font-medium line-clamp-2 mb-2 leading-5">${p.name}</h3>
        <div class="flex items-center gap-1 mb-2"><div class="flex text-yellow-400 text-xs">${'★'.repeat(Math.round(p.rating || 5))}</div></div>
        ${old}
        <div class="text-digi-red font-bold text-base">${formatPrice(p.price)} <span class="text-xs font-normal">تومان</span></div>
        <button type="button" class="quick-add-btn mt-2 w-full bg-digi-red hover:bg-red-600 text-white text-xs font-medium py-2 rounded-lg transition" data-id="${p.id}">افزودن به سبد خرید</button>
      </div>
    </a>`;
  }).join('');
  initQuickAdd();
  const countEl = document.getElementById('product-count');
  if (countEl) countEl.textContent = list.length.toLocaleString('fa-IR') + ' کالا';
  if (typeof applyPagination === 'function') applyPagination();
}



function applySiteSettings() {
  try {
    const s = JSON.parse(localStorage.getItem('armin_settings_v1') || '{}');
    if (s.supportPhone) {
      document.querySelectorAll('a[href^="tel:"]').forEach(a => {
        if (a.href.includes('0921') || a.closest('#support-panel')) {
          a.href = 'tel:' + s.supportPhone;
          if (a.textContent.includes('۰۹') || a.textContent.includes('09') || a.textContent.includes('تماس')) {
            /* keep label structure */
          }
        }
      });
      document.querySelectorAll('a[href*="wa.me"]').forEach(a => {
        const digits = String(s.supportPhone).replace(/\D/g, '');
        const ir = digits.startsWith('0') ? '98' + digits.slice(1) : digits;
        a.href = 'https://wa.me/' + ir;
      });
    }
  } catch {}
}


function applyAmazingSection() {
  const section = document.getElementById('amazing');
  if (!section) return;
  let cfg = {};
  try { cfg = JSON.parse(localStorage.getItem('armin_amazing_v1') || '{}'); } catch {}
  if (cfg.enabled === false) {
    section.classList.add('hidden');
    return;
  }
  section.classList.remove('hidden');
  if (cfg.title) {
    const h = section.querySelector('h2');
    if (h) h.textContent = cfg.title;
  }
  if (cfg.subtitle) {
    const sub = section.querySelector('p.text-white\\/80, p.text-white\\/80.text-xs');
    // try first small white p
    section.querySelectorAll('p').forEach(p => {
      if (p.className.includes('text-white') && p.className.includes('text-xs')) p.textContent = cfg.subtitle;
    });
  }
  if (cfg.hours && typeof total !== 'undefined') {
    /* timer uses its own total - set via data attr */
  }
  if (cfg.hours) {
    const hours = parseInt(cfg.hours, 10) || 12;
    window.__amazingSeconds = hours * 3600;
  }
  const ids = (cfg.productIds || []).map(Number).filter(Boolean).slice(0, 4);
  if (!ids.length) return;
  const grid = section.querySelector('.grid');
  if (!grid) return;
  grid.innerHTML = ids.map(id => {
    const p = PRODUCTS[id];
    if (!p) return '';
    const disc = p.oldPrice ? `<span class="absolute top-2 right-2 bg-white text-digi-red text-xs font-bold px-2 py-0.5 rounded-lg">٪${Math.round((1-p.price/p.oldPrice)*100)}</span>` : '';
    return `<a href="product.html?id=${p.id}" data-product-id="${p.id}" class="bg-white rounded-xl overflow-hidden product-card">
      <div class="relative aspect-square bg-white">
        <img src="${p.image}" class="w-full h-full object-contain p-2" alt="${p.name}">${disc}
      </div>
      <div class="p-3">
        <h3 class="text-xs font-medium line-clamp-2 mb-2">${p.name}</h3>
        <div class="text-digi-red font-bold text-sm">${formatPrice(p.price)} <span class="text-[10px] font-normal">تومان</span></div>
        <button type="button" class="quick-add-btn mt-2 w-full bg-digi-red text-white text-xs font-medium py-2 rounded-lg" data-id="${p.id}">افزودن به سبد</button>
      </div>
    </a>`;
  }).join('');
  if (typeof initQuickAdd === 'function') initQuickAdd();
}

function applyFooterContent() {
  let f = {};
  try { f = JSON.parse(localStorage.getItem('armin_footer_v1') || '{}'); } catch {}
  if (!f || !Object.keys(f).length) return;
  document.querySelectorAll('[data-footer="about"]').forEach(el => { if (f.about) el.textContent = f.about; });
  document.querySelectorAll('[data-footer="address"]').forEach(el => { if (f.address) el.textContent = f.address; });
  document.querySelectorAll('[data-footer="email"]').forEach(el => { if (f.email) { el.textContent = f.email; if (el.tagName === 'A') el.href = 'mailto:' + f.email; } });
  document.querySelectorAll('[data-footer="hours"]').forEach(el => { if (f.hours) el.textContent = f.hours; });
  document.querySelectorAll('[data-footer="copyright"]').forEach(el => {
    if (f.copyright) el.innerHTML = f.copyright + (el.innerHTML.includes('admin.html') ? ' · <a href="admin.html" class="text-white/40 hover:text-white/70">مدیریت</a>' : '');
  });
  if (f.links) {
    const linksEl = document.querySelector('[data-footer="links"]');
    if (linksEl) {
      linksEl.innerHTML = f.links.split('\n').map(line => {
        const parts = line.split('|').map(s => s.trim());
        if (parts.length < 2) return '';
        return `<li><a href="${parts[1]}" class="hover:text-digi-red transition">${parts[0]}</a></li>`;
      }).join('');
    }
  }
}





// ---------- Free shipping progress (every 7 purchases) ----------
const FREE_SHIP_KEY = 'armin_free_ship_v1';
const FREE_SHIP_GOAL = 7;
const SHIPPING_FEE = 65000;

function getFreeShipState() {
  try {
    return Object.assign({ progress: 0, freeCredits: 0, lifetimeBuys: 0 }, JSON.parse(localStorage.getItem(FREE_SHIP_KEY) || '{}'));
  } catch {
    return { progress: 0, freeCredits: 0, lifetimeBuys: 0 };
  }
}
function saveFreeShipState(s) {
  localStorage.setItem(FREE_SHIP_KEY, JSON.stringify(s));
}

function addPurchaseProgress(qty) {
  const n = Math.max(0, parseInt(qty, 10) || 0);
  if (!n) return getFreeShipState();
  const s = getFreeShipState();
  s.lifetimeBuys = (s.lifetimeBuys || 0) + n;
  let p = (s.progress || 0) + n;
  let credits = s.freeCredits || 0;
  while (p >= FREE_SHIP_GOAL) {
    p -= FREE_SHIP_GOAL;
    credits += 1;
  }
  s.progress = p;
  s.freeCredits = credits;
  saveFreeShipState(s);
  return s;
}

function hasFreeShippingCredit() {
  const s = getFreeShipState();
  return (s.freeCredits || 0) > 0;
}

function consumeFreeShippingCredit() {
  const s = getFreeShipState();
  if ((s.freeCredits || 0) > 0) {
    s.freeCredits -= 1;
    saveFreeShipState(s);
    return true;
  }
  return false;
}

function getShippingCost(orderSubtotal) {
  // free if credit available OR order >= 2M
  if (hasFreeShippingCredit()) return 0;
  if ((orderSubtotal || 0) >= 2000000) return 0;
  return SHIPPING_FEE;
}

function updateFreeShipUI(orderSubtotal) {
  const s = getFreeShipState();
  const progress = s.progress || 0;
  const pct = Math.min(100, Math.round((progress / FREE_SHIP_GOAL) * 100));
  const credits = s.freeCredits || 0;

  const bar = document.getElementById('free-ship-bar');
  const count = document.getElementById('free-ship-count');
  const title = document.getElementById('free-ship-title');
  const hint = document.getElementById('free-ship-hint');
  if (bar) bar.style.width = pct + '%';
  if (count) count.textContent = progress + '/' + FREE_SHIP_GOAL;
  if (title) {
    title.textContent = credits > 0
      ? ('ارسال رایگان فعال (' + credits + ' اعتبار)')
      : 'ارسال رایگان با ۷ خرید';
  }
  if (hint) {
    const left = FREE_SHIP_GOAL - progress;
    if (credits > 0) {
      hint.textContent = 'این سفارش با اعتبار ارسال رایگان شما ارسال می‌شود. بعد از ثبت، یک اعتبار کم می‌شود.';
    } else {
      hint.textContent = left + ' خرید دیگر تا ارسال رایگان بعدی · کل خریدها: ' + (s.lifetimeBuys || 0);
    }
  }

  // header progress (all pages)
  const hBar = document.getElementById('header-free-ship-bar');
  const hCount = document.getElementById('header-free-ship-count');
  const hTitle = document.getElementById('header-free-ship-title');
  if (hBar) hBar.style.width = pct + '%';
  if (hCount) hCount.textContent = progress + '/' + FREE_SHIP_GOAL;
  if (hTitle) {
    const left = FREE_SHIP_GOAL - progress;
    hTitle.textContent = credits > 0 ? ('ارسال رایگان فعال ×' + credits) : (left + ' خرید تا ارسال رایگان');
  }
  // remove old floating strip if any
  const strip = document.getElementById('free-ship-strip');
  if (strip) strip.remove();

  return { progress, credits, shipping: getShippingCost(orderSubtotal || 0) };
}

function initFreeShipBanner() {
  updateFreeShipUI(0);
}

// ---------- Dice discount (تاس بریز) ----------
// Registered user: 4 rolls. Rolls refresh after buying 3 products total.
// Discount = sum of roll results (1–6% each) → max 24%. Must apply in cart/checkout.
const DICE_KEY = 'armin_dice_v1';
const DICE_MAX_ROLLS = 4;
const DICE_BUY_RESET = 3; // after N purchased units, rolls reset

function getLoggedUser() {
  try { return JSON.parse(localStorage.getItem('armin_user') || 'null'); } catch { return null; }
}
function isUserLoggedIn() {
  const u = getLoggedUser();
  return !!(u && u.loggedIn);
}
function userDiceKey() {
  const u = getLoggedUser();
  const id = (u && (u.mobile || u.name || u.user)) || 'guest';
  return DICE_KEY + '_' + String(id);
}

function defaultDiceState() {
  return {
    rollsUsed: 0,
    rollsMax: DICE_MAX_ROLLS,
    totalPercent: 0,       // cumulative discount % (must apply)
    lastRollPercent: 0,
    lastRollAt: 0,
    code: '',
    purchasedUnits: 0,     // lifetime purchased qty for reset rule
    active: false,
    usedInOrder: false
  };
}

function getDiceState() {
  try {
    return Object.assign(defaultDiceState(), JSON.parse(localStorage.getItem(userDiceKey()) || '{}'));
  } catch {
    return defaultDiceState();
  }
}
function saveDiceState(s) {
  localStorage.setItem(userDiceKey(), JSON.stringify(s));
  syncDiceToUsersList(s);
}

function syncDiceToUsersList(s) {
  const u = getLoggedUser();
  if (!u) return;
  const mobile = u.mobile || u.name || u.user || '';
  try {
    const list = JSON.parse(localStorage.getItem('armin_users_v1') || '[]');
    let found = false;
    for (const row of list) {
      if ((row.mobile && row.mobile === mobile) || (row.name && row.name === u.name)) {
        row.diceRollsUsed = s.rollsUsed;
        row.diceTotalPercent = s.totalPercent;
        row.dicePurchased = s.purchasedUnits;
        row.diceCode = s.code || '';
        row.diceActive = !!s.active && !s.usedInOrder;
        found = true;
        break;
      }
    }
    if (!found && mobile) {
      list.push({
        name: u.name || mobile,
        mobile,
        at: Date.now(),
        type: 'dice-sync',
        diceRollsUsed: s.rollsUsed,
        diceTotalPercent: s.totalPercent,
        dicePurchased: s.purchasedUnits,
        diceCode: s.code || '',
        diceActive: !!s.active && !s.usedInOrder
      });
    }
    localStorage.setItem('armin_users_v1', JSON.stringify(list));
  } catch (e) {}
}

function diceRemaining(s) {
  // Until user has bought 3 products, remaining is based on rolls; after 3 purchases, rolls reset
  if ((s.purchasedUnits || 0) >= DICE_BUY_RESET) {
    // eligible for a fresh set — auto reset once
    if (s.rollsUsed > 0 || s.usedInOrder) {
      s.rollsUsed = 0;
      s.usedInOrder = false;
      // keep unused discount if any? after reset allow new rolls; keep totalPercent until used
      s.purchasedUnits = 0;
      saveDiceState(s);
    }
  }
  return Math.max(0, (s.rollsMax || DICE_MAX_ROLLS) - (s.rollsUsed || 0));
}

function diceFaces() {
  return ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
}

function ensureDiceUI() {
  if (document.getElementById('dice-root')) return;
  const root = document.createElement('div');
  root.id = 'dice-root';
  root.innerHTML = `
  <button type="button" id="dice-fab" class="fixed bottom-24 left-5 z-[9997] flex flex-col items-center gap-1 group" title="تاس بریز، تخفیف بگیر">
    <span class="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lg shadow-orange-500/40 flex items-center justify-center text-2xl transition group-hover:scale-105" style="animation:bounce 2.4s infinite">🎲</span>
    <span class="text-[10px] font-bold bg-white text-orange-600 px-2 py-0.5 rounded-full shadow border border-orange-100">تاس بریز</span>
  </button>
  <div id="dice-modal" class="fixed inset-0 z-[10000] hidden items-center justify-center p-4" style="background:rgba(0,0,0,.55);backdrop-filter:blur(4px)">
    <div class="w-full max-w-sm bg-[#1a1d24] text-white rounded-3xl shadow-2xl overflow-hidden relative">
      <button type="button" id="dice-close" class="absolute top-3 left-3 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-xl leading-none">×</button>
      <div class="px-6 pt-8 pb-2 text-center">
        <h3 class="text-lg font-black">تاس بریز، تخفیف بگیر!</h3>
        <p class="text-xs text-white/60 mt-1">کاربر ثبت‌نام‌شده: ۴ بار تاس · جمع تخفیف تا ۲۴٪</p>
        <p class="text-[11px] text-amber-300/90 mt-1" id="dice-remain-label"></p>
      </div>
      <div class="mx-6 my-4 rounded-2xl bg-black/40 border border-white/5 flex items-center justify-center h-40 relative overflow-hidden">
        <div id="dice-stage" class="text-7xl select-none transition-transform duration-300" style="filter:drop-shadow(0 12px 20px rgba(0,0,0,.45))">🎲</div>
      </div>
      <div id="dice-result" class="px-6 text-center min-h-[4rem]"></div>
      <div class="px-6 pb-6 space-y-2">
        <button type="button" id="dice-roll-btn" class="w-full bg-gradient-to-l from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-bold py-3 rounded-xl text-sm">تاس بریز</button>
        <button type="button" id="dice-claim-btn" class="w-full hidden bg-white text-gray-900 font-bold py-3 rounded-xl text-sm">فعال‌سازی تخفیف در سبد</button>
        <p id="dice-hint" class="text-center text-[11px] text-white/45"></p>
      </div>
    </div>
  </div>`;
  document.body.appendChild(root);

  const modal = document.getElementById('dice-modal');
  const open = () => { modal.classList.remove('hidden'); modal.classList.add('flex'); refreshDiceUI(); };
  const close = () => { modal.classList.add('hidden'); modal.classList.remove('flex'); };
  document.getElementById('dice-fab').addEventListener('click', open);
  document.getElementById('dice-close').addEventListener('click', close);
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  document.getElementById('dice-roll-btn').addEventListener('click', rollDice);
  document.getElementById('dice-claim-btn').addEventListener('click', claimDice);
}

function refreshDiceUI() {
  const s = getDiceState();
  const remain = diceRemaining(s);
  const result = document.getElementById('dice-result');
  const claim = document.getElementById('dice-claim-btn');
  const rollBtn = document.getElementById('dice-roll-btn');
  const remainLabel = document.getElementById('dice-remain-label');
  const hint = document.getElementById('dice-hint');
  const stage = document.getElementById('dice-stage');
  if (!result) return;

  if (!isUserLoggedIn()) {
    remainLabel.textContent = 'برای ریختن تاس ابتدا ثبت‌نام / ورود کنید';
    rollBtn.disabled = true;
    rollBtn.classList.add('opacity-50', 'cursor-not-allowed');
    result.innerHTML = `<div class="text-white/70 text-sm">فقط کاربران ثبت‌نام‌شده می‌توانند تاس بریزند.</div>`;
    claim.classList.add('hidden');
    hint.innerHTML = '<a href="register.html" class="text-emerald-400 underline">ورود / ثبت‌نام</a>';
    return;
  }

  remainLabel.textContent = `مانده تاس: ${remain} از ${s.rollsMax || DICE_MAX_ROLLS} · خرید تا ریست: ${s.purchasedUnits || 0}/${DICE_BUY_RESET}`;
  hint.textContent = 'بعد از خرید ۳ کالا، تعداد تاس دوباره پر می‌شود.';

  if (remain <= 0) {
    rollBtn.disabled = true;
    rollBtn.classList.add('opacity-50', 'cursor-not-allowed');
  } else {
    rollBtn.disabled = false;
    rollBtn.classList.remove('opacity-50', 'cursor-not-allowed');
  }

  if (s.totalPercent > 0 && !s.usedInOrder) {
    if (s.lastRollPercent) stage.textContent = diceFaces()[Math.min(6, s.lastRollPercent) - 1];
    result.innerHTML = `<div class="text-emerald-400 font-black text-xl">جمع تخفیف: ${s.totalPercent}٪</div>
      <div class="text-xs text-white/55 mt-1">آخرین تاس: ${s.lastRollPercent || 0}٪ · کد: <span class="font-mono" dir="ltr">${s.code || '—'}</span></div>`;
    claim.classList.remove('hidden');
  } else if (s.usedInOrder) {
    result.innerHTML = `<div class="text-white/70 text-sm">تخفیف قبلی در سفارش استفاده شده. با خرید ۳ کالا دوباره تاس می‌گیری.</div>`;
    claim.classList.add('hidden');
  } else {
    result.innerHTML = `<div class="text-white/50 text-sm">ببینیم شانست چطوره...</div>`;
    claim.classList.add('hidden');
  }
}

function rollDice() {
  if (!isUserLoggedIn()) {
    if (confirm('برای تاس انداختن باید وارد شوید. برو به ورود؟')) location.href = 'register.html';
    return;
  }
  const s = getDiceState();
  const remain = diceRemaining(s);
  if (remain <= 0) {
    showToast('تاس‌های این دوره تمام شده — ۳ کالا بخر تا ریست شود');
    refreshDiceUI();
    return;
  }

  const stage = document.getElementById('dice-stage');
  const rollBtn = document.getElementById('dice-roll-btn');
  rollBtn.disabled = true;
  let ticks = 0;
  const faces = diceFaces();
  const spin = setInterval(() => {
    stage.textContent = faces[Math.floor(Math.random() * 6)];
    stage.style.transform = `rotate(${ticks * 40}deg) scale(${1 + (ticks % 3) * 0.04})`;
    ticks++;
    if (ticks > 14) {
      clearInterval(spin);
      const n = 1 + Math.floor(Math.random() * 6);
      s.rollsUsed = (s.rollsUsed || 0) + 1;
      s.lastRollPercent = n;
      s.totalPercent = (s.totalPercent || 0) + n;
      s.lastRollAt = Date.now();
      s.code = 'TAS-' + s.totalPercent + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();
      s.active = true;
      s.usedInOrder = false;
      saveDiceState(s);
      stage.textContent = faces[n - 1];
      stage.style.transform = 'rotate(0) scale(1.1)';
      setTimeout(() => { stage.style.transform = 'rotate(0) scale(1)'; }, 200);
      refreshDiceUI();
      showToast(`+${n}٪ · جمع تخفیف: ${s.totalPercent}٪`);
    }
  }, 70);
}

function claimDice() {
  if (!isUserLoggedIn()) {
    location.href = 'register.html';
    return;
  }
  const s = getDiceState();
  if (!s.totalPercent || s.usedInOrder) return;
  s.active = true;
  saveDiceState(s);
  showToast(`تخفیف ${s.totalPercent}٪ در سبد فعال شد`);
  refreshDiceUI();
  if (document.getElementById('cart-items')) renderCartPage();
}

function getActiveDicePercent() {
  const s = getDiceState();
  if (s.totalPercent > 0 && !s.usedInOrder && (s.active || s.rollsUsed > 0)) return s.totalPercent;
  return 0;
}

function markDiceUsed() {
  const s = getDiceState();
  if (s.totalPercent > 0) {
    s.usedInOrder = true;
    s.active = false;
    // totalPercent kept for history but won't apply again
    saveDiceState(s);
  }
}

function onProductsPurchased(qty) {
  const s = getDiceState();
  s.purchasedUnits = (s.purchasedUnits || 0) + (qty || 0);
  saveDiceState(s);
  // diceRemaining will auto-reset when >= 3
  diceRemaining(s);
}

function initDiceGame() {
  ensureDiceUI();
}

// ---------- 3D interactions ----------
function init3DEffects() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const isTouch = matchMedia('(hover: none), (pointer: coarse)').matches;

  function enhanceCard(card) {
    if (card.dataset.tiltBound === '1') return;
    card.dataset.tiltBound = '1';
    card.classList.add('tilt-3d');
    if (!card.querySelector('.tilt-glare')) {
      const g = document.createElement('div');
      g.className = 'tilt-glare';
      card.style.position = card.style.position || 'relative';
      card.appendChild(g);
    }
    if (isTouch) return; // skip pointer tilt on touch

    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      const rx = (0.5 - y) * 14; // deg
      const ry = (x - 0.5) * 14;
      card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.02,1.02,1.02)`;
      const glare = card.querySelector('.tilt-glare');
      if (glare) {
        glare.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,0.4), transparent 55%)`;
      }
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1,1,1)';
    });
  }

  function scanCards() {
    document.querySelectorAll('.product-card').forEach(enhanceCard);
  }
  scanCards();

  // Observe dynamic grids
  const grid = document.getElementById('products-grid') || document.getElementById('amazing');
  if (grid && window.MutationObserver) {
    const mo = new MutationObserver(() => scanCards());
    mo.observe(grid, { childList: true, subtree: true });
  }

  // Scroll reveal
  const reveals = document.querySelectorAll('section, .product-card');
  reveals.forEach((el, i) => {
    if (el.id === 'support-panel') return;
    el.classList.add('reveal-3d');
  });
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('is-visible');
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal-3d').forEach(el => io.observe(el));

  // Hero parallax layers
  const hero = document.querySelector('.hero-slider, #hero, [data-hero]');
  if (hero && !isTouch) {
    hero.classList.add('hero-3d-scene');
    hero.addEventListener('mousemove', (e) => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      hero.querySelectorAll('img, .hero-slide').forEach((layer, idx) => {
        const depth = (idx % 3 + 1) * 8;
        layer.style.transform = `translate3d(${x * depth}px, ${y * depth}px, 0)`;
      });
    });
  }

  // Category chips
  document.querySelectorAll('a[href*="products.html"], .category-chip').forEach(el => {
    if (el.closest('nav') || el.closest('header')) return;
    el.classList.add('cat-3d');
  });

  // Primary buttons
  document.querySelectorAll('.bg-digi-red, #add-to-cart-btn, .quick-add-btn').forEach(btn => {
    btn.classList.add('btn-3d');
  });
}

// ---------- Init ----------
document.addEventListener('DOMContentLoaded', () => {
  renderProductsGrid();
  applySiteSettings();
  applyAmazingSection();
  applyFooterContent();
  initSupport();
  initDiceGame();
  initFreeShipBanner();
  initPagination();
  initColorFilters();
  initCategoryFilters();
  initMobileFilters();
  updateCartBadge();
  initSearch();
  initQuickAdd();
  initCategoryLinks();
  initNewsletter();
  initLogin();
  initCheckout();
  initHeroSlider();
  initAmazingTimer();

  // Page-specific
  if (document.getElementById('add-to-cart-btn')) initProductPage();
  if (document.getElementById('review-submit')) initReviewForm();
  if (document.getElementById('cart-items')) renderCartPage();

  // Filter listeners
  document.querySelectorAll('.filter-cat, .filter-color, .filter-feature').forEach(el => {
    el.addEventListener('change', filterProducts);
  });
  document.getElementById('apply-price')?.addEventListener('click', filterProducts);
  document.getElementById('sort-select')?.addEventListener('change', filterProducts);
  init3DEffects();
});
