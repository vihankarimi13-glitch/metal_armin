/* Admin panel for مصنوعات فلزی آرمین */
const PRODUCTS_KEY = 'armin_products_v1';
const SETTINGS_KEY = 'armin_settings_v1';
const AUTH_KEY = 'armin_admin_auth';
const ORDERS_KEY = 'armin_orders_v1';

const DEFAULT_PRODUCTS = {
  1: { id: 1, name: 'چهارپایه ۲۰ سانتی', price: 710000, oldPrice: null, image: 'images/stool-20a.jpg', gallery: ['images/stool-20a.jpg', 'images/stool-20b.jpg'], color: 'نقره‌ای چکشی', colors: ['نقره‌ای چکشی'], category: 'industrial', features: ['footrest'], height: 20, rating: 5, reviews: 20, stock: 15, desc: 'چهارپایه فلزی ۲۰ سانتی' },
  2: { id: 2, name: 'چهارپایه ۵۰ سانتی', price: 1340000, oldPrice: null, image: 'images/stool-50.jpg', gallery: ['images/stool-50.jpg'], color: 'نقره‌ای چکشی', colors: ['نقره‌ای چکشی'], category: 'industrial', features: ['footrest'], height: 50, rating: 5, reviews: 20, stock: 15, desc: 'چهارپایه فلزی ۵۰ سانتی' },
  3: { id: 3, name: 'چهارپایه ۷۰ سانتی', price: 1520000, oldPrice: null, image: 'images/stool-70.jpg', gallery: ['images/stool-70.jpg'], color: 'نقره‌ای چکشی', colors: ['نقره‌ای چکشی'], category: 'counter', features: ['footrest'], height: 70, rating: 5, reviews: 20, stock: 15, desc: 'چهارپایه فلزی ۷۰ سانتی' },
  4: { id: 4, name: 'چهارپایه یک متری', price: 1920000, oldPrice: null, image: 'images/stool-100a.jpg', gallery: ['images/stool-100a.jpg', 'images/stool-100b.jpg'], color: 'نقره‌ای چکشی', colors: ['نقره‌ای چکشی'], category: 'counter', features: ['footrest'], height: 100, rating: 5, reviews: 20, stock: 15, desc: 'چهارپایه فلزی یک متری' },
  5: { id: 5, name: 'اجاق گاز ۲۵در۲۵', price: 1300000, oldPrice: null, image: 'images/gas-25a.jpg', gallery: ['images/gas-25a.jpg', 'images/gas-25b.jpg'], color: 'نقره‌ای چکشی', colors: ['نقره‌ای چکشی'], category: 'kitchen', features: [], height: 15, rating: 5, reviews: 20, stock: 15, desc: 'اجاق گاز ۲۵در۲۵' },
  6: { id: 6, name: 'اجاق گاز ۳۰در۳۰', price: 1560000, oldPrice: null, image: 'images/gas-30.jpg', gallery: ['images/gas-30.jpg'], color: 'نقره‌ای چکشی', colors: ['نقره‌ای چکشی'], category: 'kitchen', features: [], height: 15, rating: 5, reviews: 20, stock: 15, desc: 'اجاق گاز ۳۰در۳۰' },
  7: { id: 7, name: 'اجاق گاز ۳۵در۳۵', price: 1800000, oldPrice: null, image: 'images/gas-35a.jpg', gallery: ['images/gas-35a.jpg', 'images/gas-35b.jpg'], color: 'نقره‌ای چکشی', colors: ['نقره‌ای چکشی'], category: 'kitchen', features: [], height: 18, rating: 5, reviews: 20, stock: 15, desc: 'اجاق گاز ۳۵در۳۵' },
  8: { id: 8, name: 'جاکفشی ۳ طبقه', price: 1300000, oldPrice: null, image: 'images/rack-3.jpg', gallery: ['images/rack-3.jpg'], color: 'مشکی چکشی', colors: ['مشکی چکشی'], category: 'industrial', features: [], height: 45, rating: 5, reviews: 20, stock: 15, desc: 'جاکفشی ۳ طبقه' },
  9: { id: 9, name: 'جاکفشی ۵ طبقه', price: 1870000, oldPrice: null, image: 'images/rack-5.jpg', gallery: ['images/rack-5.jpg'], color: 'مشکی چکشی', colors: ['مشکی چکشی'], category: 'industrial', features: [], height: 90, rating: 5, reviews: 20, stock: 15, desc: 'جاکفشی ۵ طبقه' }
};

const DEFAULT_SETTINGS = {
  shopName: 'مصنوعات فلزی آرمین',
  supportPhone: '09213453612',
  supportText: 'پاسخگویی ۹ صبح تا ۹ شب',
  adminPass: 'admin123'
};

const CAT_LABEL = { industrial: 'صنعتی', counter: 'کانتر', kitchen: 'آشپزخانه' };

function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.style.opacity = '1';
  el.style.transform = 'translate(-50%, 0)';
  clearTimeout(el._t);
  el._t = setTimeout(() => { el.style.opacity = '0'; }, 2500);
}

function getSettings() {
  try {
    return { ...DEFAULT_SETTINGS, ...(JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}')) };
  } catch { return { ...DEFAULT_SETTINGS }; }
}

function saveSettings(s) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
}

function getProducts() {
  try {
    const raw = localStorage.getItem(PRODUCTS_KEY);
    if (raw) {
      const data = JSON.parse(raw);
      if (data && Object.keys(data).length) return data;
    }
  } catch {}
  // seed defaults
  const copy = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(copy));
  return copy;
}

function saveProducts(map) {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(map));
}

function formatPrice(n) {
  return Number(n || 0).toLocaleString('fa-IR');
}

function compressImage(file, maxW = 900, quality = 0.72) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        let w = img.width, h = img.height;
        if (w > maxW) { h = Math.round(h * maxW / w); w = maxW; }
        const canvas = document.createElement('canvas');
        canvas.width = w; canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/* ---------- Auth ---------- */
function isAuthed() {
  return sessionStorage.getItem(AUTH_KEY) === '1';
}

function showApp() {
  document.getElementById('login-gate').classList.add('hidden');
  document.getElementById('admin-app').classList.remove('hidden');
  renderDashboard();
  renderProductsTable();
  renderOrders();
  fillSettingsForm();
  renderReviewsAdmin();
  renderUsersAdmin();
  fillAmazingForm();
  fillShowcaseForm();
  fillFooterForm();
}

document.getElementById('admin-login-btn').addEventListener('click', () => {
  const pass = document.getElementById('admin-pass').value;
  const settings = getSettings();
  if (pass === settings.adminPass) {
    sessionStorage.setItem(AUTH_KEY, '1');
    showApp();
  } else toast('رمز عبور اشتباه است');
});
document.getElementById('admin-pass').addEventListener('keydown', e => {
  if (e.key === 'Enter') document.getElementById('admin-login-btn').click();
});
document.getElementById('logout-btn').addEventListener('click', () => {
  sessionStorage.removeItem(AUTH_KEY);
  location.reload();
});

/* ---------- Tabs ---------- */
document.querySelectorAll('.nav-item[data-tab]').forEach(btn => {
  btn.addEventListener('click', () => {
    const tab = btn.dataset.tab;
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
    document.getElementById('tab-' + tab).classList.remove('hidden');
    document.querySelectorAll('.nav-item[data-tab]').forEach(b => {
      b.classList.remove('active');
      if (b.classList.contains('text-white/80') || b.classList.contains('bg-gray-100')) {
        /* mobile chips */
      }
    });
    document.querySelectorAll(`.nav-item[data-tab="${tab}"]`).forEach(b => b.classList.add('active'));
    const titles = { dashboard: 'داشبورد', products: 'محصولات', reviews: 'نظرات', users: 'ثبت‌نام‌ها', showcase: 'نمایش سه‌بعدی', amazing: 'شگفت‌انگیز', footer: 'فوتر', orders: 'سفارش‌ها', settings: 'تنظیمات' };
    document.getElementById('page-title').textContent = titles[tab] || '';
  });
});

/* ---------- Dashboard ---------- */
function renderDashboard() {
  const products = getProducts();
  const list = Object.values(products);
  document.getElementById('stat-products').textContent = list.length.toLocaleString('fa-IR');
  document.getElementById('stat-stock').textContent = list.reduce((s, p) => s + (p.stock || 0), 0).toLocaleString('fa-IR');
  let orders = [];
  try { orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]'); } catch {}
  document.getElementById('stat-orders').textContent = orders.length.toLocaleString('fa-IR');
  const val = list.reduce((s, p) => s + (p.price || 0) * (p.stock || 0), 0);
  document.getElementById('stat-value').textContent = formatPrice(val) + ' ت';
}

/* ---------- Products table ---------- */
function renderProductsTable() {
  const products = getProducts();
  const tbody = document.getElementById('products-table');
  const rows = Object.values(products).sort((a, b) => a.id - b.id);
  tbody.innerHTML = rows.map(p => `
    <tr class="border-t border-gray-100 hover:bg-gray-50">
      <td class="p-3"><img src="${p.image}" class="thumb" alt=""></td>
      <td class="p-3 font-medium">${p.name}</td>
      <td class="p-3 text-digi-red font-bold whitespace-nowrap">${formatPrice(p.price)}</td>
      <td class="p-3">${(p.stock ?? 0).toLocaleString('fa-IR')}</td>
      <td class="p-3 text-gray-500">${CAT_LABEL[p.category] || p.category}</td>
      <td class="p-3 whitespace-nowrap">
        <button type="button" class="text-digi-red text-sm font-medium ml-3" data-edit="${p.id}">ویرایش</button>
        <button type="button" class="text-red-500 text-sm" data-del="${p.id}">حذف</button>
      </td>
    </tr>
  `).join('') || '<tr><td colspan="6" class="p-8 text-center text-gray-400">محصولی نیست</td></tr>';

  tbody.querySelectorAll('[data-edit]').forEach(btn => {
    btn.addEventListener('click', () => openModal(parseInt(btn.dataset.edit, 10)));
  });
  tbody.querySelectorAll('[data-del]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.del, 10);
      if (!confirm('این محصول حذف شود؟')) return;
      const map = getProducts();
      delete map[id];
      saveProducts(map);
      renderProductsTable();
      renderDashboard();
      toast('محصول حذف شد');
    });
  });
}

/* ---------- Modal / form ---------- */
let galleryState = [];

function openModal(id) {
  const modal = document.getElementById('product-modal');
  modal.classList.remove('hidden');
  document.getElementById('modal-title').textContent = id ? 'ویرایش محصول' : 'محصول جدید';
  const map = getProducts();
  const p = id ? map[id] : null;
  document.getElementById('f-id').value = id || '';
  document.getElementById('f-name').value = p?.name || '';
  document.getElementById('f-price').value = p?.price ?? '';
  document.getElementById('f-old-price').value = p?.oldPrice ?? '';
  document.getElementById('f-stock').value = p?.stock ?? 10;
  document.getElementById('f-height').value = p?.height ?? 0;
  document.getElementById('f-category').value = p?.category || 'industrial';
  document.getElementById('f-color').value = p?.color || 'نقره‌ای چکشی';
  document.getElementById('f-desc').value = p?.desc || '';
  document.getElementById('f-image').value = p?.image || '';
  galleryState = [...(p?.gallery || (p?.image ? [p.image] : []))];
  updateMainPreview(p?.image);
  renderGalleryList();
}

function closeModal() {
  document.getElementById('product-modal').classList.add('hidden');
}

function updateMainPreview(src) {
  const img = document.getElementById('main-preview');
  if (src) {
    img.src = src;
    img.classList.remove('hidden');
    document.getElementById('f-image').value = src;
  } else {
    img.classList.add('hidden');
    img.removeAttribute('src');
  }
}

function renderGalleryList() {
  const wrap = document.getElementById('gallery-list');
  wrap.innerHTML = galleryState.map((src, i) => `
    <div class="relative">
      <img src="${src}" class="thumb">
      <button type="button" data-gdel="${i}" class="absolute -top-1 -left-1 w-5 h-5 bg-red-500 text-white rounded-full text-xs leading-none">×</button>
    </div>
  `).join('');
  wrap.querySelectorAll('[data-gdel]').forEach(btn => {
    btn.addEventListener('click', () => {
      galleryState.splice(parseInt(btn.dataset.gdel, 10), 1);
      renderGalleryList();
    });
  });
  document.getElementById('f-gallery').value = JSON.stringify(galleryState);
}

document.getElementById('modal-close').addEventListener('click', closeModal);
document.getElementById('modal-cancel').addEventListener('click', closeModal);
document.getElementById('btn-new-product').addEventListener('click', () => openModal(null));

// Main image upload
const mainDrop = document.getElementById('main-drop');
const mainFile = document.getElementById('f-main-file');
mainDrop.addEventListener('click', () => mainFile.click());
mainDrop.addEventListener('dragover', e => { e.preventDefault(); mainDrop.classList.add('drag'); });
mainDrop.addEventListener('dragleave', () => mainDrop.classList.remove('drag'));
mainDrop.addEventListener('drop', async e => {
  e.preventDefault(); mainDrop.classList.remove('drag');
  const file = e.dataTransfer.files?.[0];
  if (file) await handleMainFile(file);
});
mainFile.addEventListener('change', async () => {
  if (mainFile.files?.[0]) await handleMainFile(mainFile.files[0]);
  mainFile.value = '';
});
async function handleMainFile(file) {
  try {
    toast('در حال فشرده‌سازی عکس...');
    const data = await compressImage(file);
    updateMainPreview(data);
    if (!galleryState.includes(data)) {
      galleryState.unshift(data);
      renderGalleryList();
    }
    toast('عکس اصلی تنظیم شد');
  } catch { toast('خطا در خواندن عکس'); }
}

// Gallery upload
const galDrop = document.getElementById('gallery-drop');
const galFiles = document.getElementById('f-gallery-files');
galDrop.addEventListener('click', () => galFiles.click());
galDrop.addEventListener('dragover', e => { e.preventDefault(); galDrop.classList.add('drag'); });
galDrop.addEventListener('dragleave', () => galDrop.classList.remove('drag'));
galDrop.addEventListener('drop', async e => {
  e.preventDefault(); galDrop.classList.remove('drag');
  await handleGalleryFiles(e.dataTransfer.files);
});
galFiles.addEventListener('change', async () => {
  await handleGalleryFiles(galFiles.files);
  galFiles.value = '';
});
async function handleGalleryFiles(fileList) {
  const files = [...fileList].filter(f => f.type.startsWith('image/'));
  for (const f of files) {
    try {
      const data = await compressImage(f);
      galleryState.push(data);
    } catch {}
  }
  renderGalleryList();
  toast(files.length + ' عکس به گالری اضافه شد');
}

document.getElementById('product-form').addEventListener('submit', e => {
  e.preventDefault();
  const map = getProducts();
  let id = document.getElementById('f-id').value;
  if (id) id = parseInt(id, 10);
  else {
    const ids = Object.keys(map).map(Number);
    id = ids.length ? Math.max(...ids) + 1 : 1;
  }
  const image = document.getElementById('f-image').value || galleryState[0] || '';
  if (!image) { toast('حداقل یک عکس لازم است'); return; }
  const oldRaw = document.getElementById('f-old-price').value;
  const color = document.getElementById('f-color').value.trim() || 'نقره‌ای چکشی';
  const product = {
    id,
    name: document.getElementById('f-name').value.trim(),
    price: parseInt(document.getElementById('f-price').value, 10) || 0,
    oldPrice: oldRaw ? parseInt(oldRaw, 10) : null,
    image,
    gallery: galleryState.length ? galleryState : [image],
    color,
    colors: [color],
    category: document.getElementById('f-category').value,
    features: [],
    height: parseInt(document.getElementById('f-height').value, 10) || 0,
    rating: map[id]?.rating || 5,
    reviews: map[id]?.reviews || 0,
    stock: parseInt(document.getElementById('f-stock').value, 10) || 0,
    desc: document.getElementById('f-desc').value.trim()
  };
  map[id] = product;
  try {
    saveProducts(map);
  } catch (err) {
    toast('حافظه پر است — عکس‌ها را کوچک‌تر کنید');
    return;
  }
  closeModal();
  renderProductsTable();
  renderDashboard();
  toast('محصول ذخیره شد — فروشگاه را رفرش کنید');
});

/* ---------- Orders ---------- */
function renderOrders() {
  let orders = [];
  try { orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]'); } catch {}
  const el = document.getElementById('orders-list');
  if (!orders.length) {
    el.innerHTML = '<div class="bg-white rounded-2xl border border-gray-100 p-8 text-center text-gray-400 text-sm">هنوز سفارشی ثبت نشده. بعد از اتصال درگاه، سفارش‌ها اینجا نمایش داده می‌شوند.</div>';
    return;
  }
  el.innerHTML = orders.slice().reverse().map((o, i) => `
    <div class="bg-white rounded-2xl border border-gray-100 p-4 text-sm">
      <div class="flex justify-between mb-2">
        <span class="font-bold">سفارش ${o.id || i + 1}</span>
        <span class="text-gray-400">${o.date || ''}</span>
      </div>
      <div class="text-gray-600">${o.name || ''} — ${o.phone || ''}</div>
      <div class="text-digi-red font-bold mt-1">${formatPrice(o.total || 0)} تومان</div>
    </div>
  `).join('');
}

/* ---------- Settings ---------- */
function fillSettingsForm() {
  const s = getSettings();
  document.getElementById('set-shop-name').value = s.shopName || '';
  document.getElementById('set-support-phone').value = s.supportPhone || '';
  document.getElementById('set-support-text').value = s.supportText || '';
  document.getElementById('set-admin-pass').value = s.adminPass || '';
}

document.getElementById('save-settings').addEventListener('click', () => {
  const s = {
    shopName: document.getElementById('set-shop-name').value.trim(),
    supportPhone: document.getElementById('set-support-phone').value.trim(),
    supportText: document.getElementById('set-support-text').value.trim(),
    adminPass: document.getElementById('set-admin-pass').value.trim() || 'admin123'
  };
  saveSettings(s);
  toast('تنظیمات ذخیره شد');
});

document.getElementById('export-data').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify({ products: getProducts(), settings: getSettings() }, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'armin-backup.json';
  a.click();
});

document.getElementById('import-data').addEventListener('change', async e => {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    const text = await file.text();
    const data = JSON.parse(text);
    if (data.products) saveProducts(data.products);
    if (data.settings) saveSettings(data.settings);
    renderProductsTable();
    renderDashboard();
    fillSettingsForm();
    toast('بازیابی انجام شد');
  } catch { toast('فایل نامعتبر است'); }
  e.target.value = '';
});

document.getElementById('reset-products').addEventListener('click', () => {
  if (!confirm('همه محصولات به حالت پیش‌فرض برگردند؟')) return;
  saveProducts(JSON.parse(JSON.stringify(DEFAULT_PRODUCTS)));
  renderProductsTable();
  renderDashboard();
  toast('محصولات پیش‌فرض بارگذاری شد');
});



/* ---------- Reviews admin ---------- */
function collectAllReviews() {
  const out = [];
  // per-product keys
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.startsWith('armin_reviews_')) {
      const pid = k.replace('armin_reviews_', '');
      try {
        const list = JSON.parse(localStorage.getItem(k) || '[]');
        list.forEach((r, idx) => out.push({ ...r, productId: pid, key: k, index: idx }));
      } catch {}
    }
  }
  // global site reviews
  try {
    const site = JSON.parse(localStorage.getItem('armin_site_reviews') || '[]');
    site.forEach((r, idx) => out.push({ ...r, productId: 'site', key: 'armin_site_reviews', index: idx }));
  } catch {}
  out.sort((a, b) => (b.at || 0) - (a.at || 0));
  return out;
}

function renderReviewsAdmin() {
  const el = document.getElementById('reviews-admin-list');
  if (!el) return;
  const products = getProducts();
  const list = collectAllReviews();
  if (!list.length) {
    el.innerHTML = '<div class="bg-white rounded-2xl border border-gray-100 p-8 text-center text-gray-400 text-sm">هنوز نظری ثبت نشده است.</div>';
    return;
  }
  el.innerHTML = list.map((r, i) => {
    const pname = r.productId === 'site' ? 'نظر عمومی سایت' : (products[r.productId]?.name || ('محصول #' + r.productId));
    const stars = '★'.repeat(r.stars || 0) + '☆'.repeat(5 - (r.stars || 0));
    const date = r.at ? new Date(r.at).toLocaleString('fa-IR') : '—';
    return `<div class="bg-white rounded-2xl border border-gray-100 p-4 text-sm">
      <div class="flex flex-wrap items-start justify-between gap-2 mb-2">
        <div>
          <div class="font-bold">${r.name || 'بدون نام'}</div>
          <div class="text-yellow-500 text-xs mt-0.5">${stars}</div>
        </div>
        <div class="text-left text-xs text-gray-400">
          <div>${pname}</div>
          <div>${date}</div>
        </div>
      </div>
      <p class="text-gray-600 leading-7 mb-3">${r.text || ''}</p>
      <button type="button" class="text-red-500 text-xs font-medium" data-rev-del="${i}">حذف نظر</button>
    </div>`;
  }).join('');

  const snapshot = list;
  el.querySelectorAll('[data-rev-del]').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = snapshot[parseInt(btn.dataset.revDel, 10)];
      if (!item || !confirm('این نظر حذف شود؟')) return;
      try {
        const arr = JSON.parse(localStorage.getItem(item.key) || '[]');
        // match by at+name+text
        const next = arr.filter(x => !(x.at === item.at && x.name === item.name && x.text === item.text));
        localStorage.setItem(item.key, JSON.stringify(next));
      } catch {}
      renderReviewsAdmin();
      toast('نظر حذف شد');
    });
  });
}

document.getElementById('refresh-reviews')?.addEventListener('click', () => { renderReviewsAdmin(); toast('بروز شد'); });

/* ---------- Users / registrations ---------- */
function getUsers() {
  try { return JSON.parse(localStorage.getItem('armin_users_v1') || '[]'); } catch { return []; }
}
function saveUsers(list) {
  localStorage.setItem('armin_users_v1', JSON.stringify(list));
}


function renderUsersAdmin() {
  const tbody = document.getElementById('users-table');
  if (!tbody) return;
  // merge dice keys from localStorage
  const users = getUsers();
  // also scan armin_dice_v1_* keys
  const diceMap = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.startsWith('armin_dice_v1_')) {
      const id = k.replace('armin_dice_v1_', '');
      try { diceMap[id] = JSON.parse(localStorage.getItem(k) || '{}'); } catch {}
    }
  }
  const rows = users.slice().reverse();
  // ensure dice-only identities appear
  Object.keys(diceMap).forEach(id => {
    if (id === 'guest') return;
    const exists = users.some(u => (u.mobile === id) || (u.name === id));
    if (!exists) {
      rows.unshift({
        name: id,
        mobile: id,
        at: diceMap[id].lastRollAt || 0,
        type: 'dice',
        diceRollsUsed: diceMap[id].rollsUsed,
        diceTotalPercent: diceMap[id].totalPercent,
        dicePurchased: diceMap[id].purchasedUnits
      });
    }
  });

  if (!rows.length) {
    tbody.innerHTML = '<tr><td colspan="6" class="p-8 text-center text-gray-400">هنوز ثبت‌نامی نیست.</td></tr>';
    return;
  }

  tbody.innerHTML = rows.map((u, i) => {
    const key = u.mobile || u.name || '';
    const d = diceMap[key] || {};
    const rollsUsed = u.diceRollsUsed ?? d.rollsUsed ?? 0;
    const totalPct = u.diceTotalPercent ?? d.totalPercent ?? 0;
    const purchased = u.dicePurchased ?? d.purchasedUnits ?? 0;
    const remain = Math.max(0, 4 - rollsUsed);
    return `<tr class="border-t border-gray-100">
      <td class="p-3 font-medium">${u.name || '—'}</td>
      <td class="p-3" dir="ltr">${u.mobile || u.email || '—'}</td>
      <td class="p-3 text-xs">تاس: ${rollsUsed}/4 (مانده ${remain})<br>تخفیف: <b class="text-digi-red">${totalPct}٪</b><br>خرید: ${purchased}/3</td>
      <td class="p-3 text-gray-400 text-xs">${u.at ? new Date(u.at).toLocaleString('fa-IR') : '—'}</td>
      <td class="p-3 space-x-1 space-x-reverse whitespace-nowrap">
        <button type="button" class="text-xs bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded-lg" data-dice-reset="${key}">ریست تاس (۰)</button>
        <button type="button" class="text-xs bg-emerald-50 text-emerald-700 hover:bg-emerald-100 px-2 py-1 rounded-lg" data-dice-refill="${key}">۴ تاس دوباره</button>
        <button type="button" class="text-red-500 text-xs" data-user-del="${key}">حذف</button>
      </td>
    </tr>`;
  }).join('');

  tbody.querySelectorAll('[data-dice-reset]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.diceReset;
      if (!key || !confirm('تاس این کاربر صفر شود؟')) return;
      const k = 'armin_dice_v1_' + key;
      let s = {};
      try { s = JSON.parse(localStorage.getItem(k) || '{}'); } catch {}
      s.rollsUsed = 4; // no remaining
      s.totalPercent = 0;
      s.active = false;
      s.usedInOrder = true;
      s.lastRollPercent = 0;
      s.code = '';
      localStorage.setItem(k, JSON.stringify(s));
      // sync users list
      const list = getUsers();
      list.forEach(u => {
        if ((u.mobile === key) || (u.name === key)) {
          u.diceRollsUsed = 4;
          u.diceTotalPercent = 0;
        }
      });
      saveUsers(list);
      renderUsersAdmin();
      toast('تاس کاربر صفر شد');
    });
  });

  tbody.querySelectorAll('[data-dice-refill]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.diceRefill;
      if (!key || !confirm('۴ تاس جدید به کاربر داده شود؟')) return;
      const k = 'armin_dice_v1_' + key;
      let s = {};
      try { s = JSON.parse(localStorage.getItem(k) || '{}'); } catch {}
      s.rollsUsed = 0;
      s.rollsMax = 4;
      s.purchasedUnits = 0;
      s.usedInOrder = false;
      // keep totalPercent so existing discount still applies unless cleared
      localStorage.setItem(k, JSON.stringify(s));
      const list = getUsers();
      list.forEach(u => {
        if ((u.mobile === key) || (u.name === key)) {
          u.diceRollsUsed = 0;
          u.dicePurchased = 0;
        }
      });
      saveUsers(list);
      renderUsersAdmin();
      toast('۴ تاس شارژ شد');
    });
  });

  tbody.querySelectorAll('[data-user-del]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.userDel;
      if (!confirm('این کاربر حذف شود؟')) return;
      let list = getUsers().filter(u => (u.mobile || u.name) !== key);
      saveUsers(list);
      localStorage.removeItem('armin_dice_v1_' + key);
      renderUsersAdmin();
      toast('حذف شد');
    });
  });
}


document.getElementById('refresh-users')?.addEventListener('click', () => { renderUsersAdmin(); toast('بروز شد'); });

/* ---------- 3D product showcase ---------- */
const SHOWCASE_KEY = 'armin_showcase_v1';
const DEFAULT_SHOWCASE = {
  enabled: true, autoplay: true, speed: 3100,
  title: 'محصولات آرمین از نزدیک',
  subtitle: 'کیفیت ساخت را از هر زاویه ببینید',
  productIds: [1,2,3,4,5,6,7,8,9]
};
function getShowcaseSettings() {
  try { return { ...DEFAULT_SHOWCASE, ...(JSON.parse(localStorage.getItem(SHOWCASE_KEY) || '{}')) }; }
  catch { return { ...DEFAULT_SHOWCASE }; }
}
function fillShowcaseForm() {
  const s = getShowcaseSettings();
  document.getElementById('sc-title').value = s.title || DEFAULT_SHOWCASE.title;
  document.getElementById('sc-subtitle').value = s.subtitle || DEFAULT_SHOWCASE.subtitle;
  document.getElementById('sc-enabled').checked = s.enabled !== false;
  document.getElementById('sc-autoplay').checked = s.autoplay !== false;
  document.getElementById('sc-speed').value = String(s.speed || 3100);
  const selected = new Set((s.productIds || DEFAULT_SHOWCASE.productIds).map(Number));
  const products = Object.values(getProducts()).sort((a,b)=>a.id-b.id);
  document.getElementById('sc-product-checks').innerHTML = products.map(p => `
    <label class="flex items-center gap-3 border border-gray-100 rounded-xl p-2.5 hover:bg-gray-50 cursor-pointer">
      <input type="checkbox" class="sc-product-check rounded text-digi-red" value="${p.id}" ${selected.has(Number(p.id))?'checked':''}>
      <img src="${p.image}" class="thumb !w-12 !h-12" alt="">
      <span class="font-medium">${p.name}</span>
    </label>`).join('') || '<p class="text-gray-400">محصولی ثبت نشده است.</p>';
}
document.getElementById('save-showcase')?.addEventListener('click', () => {
  const productIds = [...document.querySelectorAll('.sc-product-check:checked')].map(x=>Number(x.value));
  if (!productIds.length) { toast('حداقل یک محصول را انتخاب کنید'); return; }
  const settings = {
    enabled: document.getElementById('sc-enabled').checked,
    autoplay: document.getElementById('sc-autoplay').checked,
    speed: Number(document.getElementById('sc-speed').value) || 3100,
    title: document.getElementById('sc-title').value.trim() || DEFAULT_SHOWCASE.title,
    subtitle: document.getElementById('sc-subtitle').value.trim() || DEFAULT_SHOWCASE.subtitle,
    productIds
  };
  localStorage.setItem(SHOWCASE_KEY, JSON.stringify(settings));
  toast('تنظیمات نمایش سه‌بعدی ذخیره شد');
});
document.getElementById('reset-showcase')?.addEventListener('click', () => {
  localStorage.removeItem(SHOWCASE_KEY);
  fillShowcaseForm();
  toast('تنظیمات به حالت پیش‌فرض برگشت');
});

/* ---------- Amazing section ---------- */
const AMAZING_KEY = 'armin_amazing_v1';
function getAmazing() {
  try {
    return Object.assign({
      enabled: true,
      title: 'پیشنهاد شگفت‌انگیز',
      subtitle: 'فقط تا پایان تایمر',
      hours: 12,
      productIds: [4, 5, 2, 9]
    }, JSON.parse(localStorage.getItem(AMAZING_KEY) || '{}'));
  } catch {
    return { enabled: true, title: 'پیشنهاد شگفت‌انگیز', subtitle: 'فقط تا پایان تایمر', hours: 12, productIds: [4, 5, 2, 9] };
  }
}
function saveAmazing(data) {
  localStorage.setItem(AMAZING_KEY, JSON.stringify(data));
}
function fillAmazingForm() {
  const a = getAmazing();
  const t = document.getElementById('amz-title');
  if (!t) return;
  t.value = a.title || '';
  document.getElementById('amz-subtitle').value = a.subtitle || '';
  document.getElementById('amz-hours').value = a.hours || 12;
  document.getElementById('amz-enabled').checked = a.enabled !== false;
  const box = document.getElementById('amz-product-checks');
  const products = getProducts();
  const selected = new Set((a.productIds || []).map(Number));
  box.innerHTML = Object.values(products).sort((x,y)=>x.id-y.id).map(p => `
    <label class="flex items-center gap-2 border border-gray-100 rounded-xl px-3 py-2 cursor-pointer hover:bg-gray-50">
      <input type="checkbox" class="amz-pid rounded text-digi-red" value="${p.id}" ${selected.has(p.id)?'checked':''}>
      <span class="truncate">${p.name}</span>
    </label>
  `).join('');
}
document.getElementById('save-amazing')?.addEventListener('click', () => {
  const ids = [...document.querySelectorAll('.amz-pid:checked')].map(c => parseInt(c.value, 10)).slice(0, 4);
  saveAmazing({
    enabled: document.getElementById('amz-enabled').checked,
    title: document.getElementById('amz-title').value.trim(),
    subtitle: document.getElementById('amz-subtitle').value.trim(),
    hours: parseInt(document.getElementById('amz-hours').value, 10) || 12,
    productIds: ids
  });
  toast('بخش شگفت‌انگیز ذخیره شد — صفحه اصلی را رفرش کنید');
});

/* ---------- Footer content ---------- */
const FOOTER_KEY = 'armin_footer_v1';
function getFooter() {
  try {
    return Object.assign({
      about: 'تولید و فروش چهارپایه و محصولات فلزی با کیفیت، ارسال به سراسر کشور.',
      address: '',
      email: '',
      hours: 'همه‌روزه ۹ صبح تا ۹ شب',
      copyright: 'تمامی حقوق محفوظ است',
      links: 'سوالات متداول|#faq\nتماس با ما|tel:09213453612\nمحصولات|products.html'
    }, JSON.parse(localStorage.getItem(FOOTER_KEY) || '{}'));
  } catch {
    return {};
  }
}
function saveFooter(data) {
  localStorage.setItem(FOOTER_KEY, JSON.stringify(data));
}
function fillFooterForm() {
  const f = getFooter();
  if (!document.getElementById('ft-about')) return;
  document.getElementById('ft-about').value = f.about || '';
  document.getElementById('ft-address').value = f.address || '';
  document.getElementById('ft-email').value = f.email || '';
  document.getElementById('ft-hours').value = f.hours || '';
  document.getElementById('ft-copy').value = f.copyright || '';
  document.getElementById('ft-links').value = f.links || '';
}
document.getElementById('save-footer')?.addEventListener('click', () => {
  saveFooter({
    about: document.getElementById('ft-about').value.trim(),
    address: document.getElementById('ft-address').value.trim(),
    email: document.getElementById('ft-email').value.trim(),
    hours: document.getElementById('ft-hours').value.trim(),
    copyright: document.getElementById('ft-copy').value.trim(),
    links: document.getElementById('ft-links').value
  });
  toast('فوتر ذخیره شد — فروشگاه را رفرش کنید');
});

/* ---------- Boot ---------- */
if (isAuthed()) showApp();
