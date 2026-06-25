/* ===========================
   LUXE E-COMMERCE — APP.JS
   =========================== */

'use strict';

// ── DATA ──────────────────────────────────────────────────────────────────────
const PRODUCTS = [
  { id:1,  name:'Linen Wrap Dress',         brand:'Atelier Maren', category:'clothing',    price:189, originalPrice:null, rating:4.9, reviews:142, emoji:'👗', badge:'new',  colors:['#c8a96e','#1a1612','#e8ddd0'], tags:['clothing','new'] },
  { id:2,  name:'Merino Knit Cardigan',      brand:'Studio Oslo',   category:'clothing',    price:145, originalPrice:180, rating:4.7, reviews:89,  emoji:'🧥', badge:'sale', colors:['#c8a96e','#5c5047','#f5f0e8'], tags:['clothing'] },
  { id:3,  name:'Leather Crossbody Bag',     brand:'Maison Cuir',   category:'accessories', price:320, originalPrice:null, rating:5.0, reviews:56,  emoji:'👜', badge:'ltd',  colors:['#1a1612','#8b6940','#e2c999'], tags:['accessories'] },
  { id:4,  name:'Ribbed Cashmere Turtleneck',brand:'Atelier Maren', category:'clothing',    price:265, originalPrice:null, rating:4.8, reviews:203, emoji:'🧶', badge:null,   colors:['#f5f0e8','#5c5047','#c8a96e'], tags:['clothing'] },
  { id:5,  name:'Botanical Facial Oil',      brand:'Verdure Lab',   category:'beauty',      price:68,  originalPrice:85,  rating:4.9, reviews:318, emoji:'🌿', badge:'sale', colors:['#a8c5a0','#f5f0e8'], tags:['beauty'] },
  { id:6,  name:'Stoneware Espresso Set',    brand:'Clay & Form',   category:'home',        price:95,  originalPrice:null, rating:4.6, reviews:74,  emoji:'☕', badge:'new',  colors:['#9c8e84','#1a1612','#f5f0e8'], tags:['home','new'] },
  { id:7,  name:'Wide-Leg Linen Trousers',   brand:'Studio Oslo',   category:'clothing',    price:158, originalPrice:null, rating:4.7, reviews:91,  emoji:'👖', badge:null,   colors:['#f5f0e8','#c8a96e','#1a1612'], tags:['clothing'] },
  { id:8,  name:'Scented Soy Candle Set',    brand:'Hearth & Holt', category:'home',        price:42,  originalPrice:null, rating:4.8, reviews:256, emoji:'🕯️', badge:'new',  colors:['#f5f0e8','#c8a96e'], tags:['home','new'] },
  { id:9,  name:'Silk Hair Wrap',            brand:'Maison Cuir',   category:'accessories', price:55,  originalPrice:70,  rating:4.5, reviews:147, emoji:'🎀', badge:'sale', colors:['#c8a96e','#d4a0b0','#1a1612'], tags:['accessories'] },
  { id:10, name:'Niacinamide Serum',         brand:'Verdure Lab',   category:'beauty',      price:48,  originalPrice:null, rating:4.9, reviews:429, emoji:'✨', badge:null,   colors:['#f5f0e8','#c8a96e'], tags:['beauty'] },
  { id:11, name:'Hand-Thrown Vase',          brand:'Clay & Form',   category:'home',        price:125, originalPrice:null, rating:4.7, reviews:38,  emoji:'🏺', badge:'ltd',  colors:['#9c8e84','#c8a96e','#1a1612'], tags:['home'] },
  { id:12, name:'Structured Canvas Tote',    brand:'Maison Cuir',   category:'accessories', price:175, originalPrice:220, rating:4.8, reviews:112, emoji:'🛍️', badge:'sale', colors:['#f5f0e8','#1a1612','#c8a96e'], tags:['accessories'] },
  { id:13, name:'Boxy Organic Cotton Tee',   brand:'Studio Oslo',   category:'clothing',    price:62,  originalPrice:null, rating:4.6, reviews:188, emoji:'👕', badge:'new',  colors:['#f5f0e8','#1a1612','#9c8e84'], tags:['clothing','new'] },
  { id:14, name:'Rosehip Facial Balm',       brand:'Verdure Lab',   category:'beauty',      price:38,  originalPrice:null, rating:4.8, reviews:267, emoji:'🌸', badge:null,   colors:['#d4a0b0','#f5f0e8'], tags:['beauty'] },
  { id:15, name:'Linen Napkin Set (6)',       brand:'Hearth & Holt', category:'home',        price:78,  originalPrice:null, rating:4.7, reviews:93,  emoji:'🍽️', badge:null,   colors:['#f5f0e8','#c8a96e','#9c8e84'], tags:['home'] },
  { id:16, name:'Gold-Fill Hoop Earrings',   brand:'Maison Cuir',   category:'accessories', price:120, originalPrice:null, rating:4.9, reviews:204, emoji:'💛', badge:'new',  colors:['#c8a96e'], tags:['accessories','new'] },
  { id:17, name:'Oversized Linen Shirt',     brand:'Atelier Maren', category:'clothing',    price:135, originalPrice:168, rating:4.6, reviews:76,  emoji:'👔', badge:'sale', colors:['#f5f0e8','#1a1612','#c8a96e'], tags:['clothing'] },
  { id:18, name:'Room Mist — Cedar & Smoke', brand:'Hearth & Holt', category:'home',        price:36,  originalPrice:null, rating:4.5, reviews:134, emoji:'💨', badge:null,   colors:['#9c8e84','#1a1612'], tags:['home'] },
  { id:19, name:'Mineral SPF 40 Tinted',     brand:'Verdure Lab',   category:'beauty',      price:52,  originalPrice:null, rating:4.8, reviews:381, emoji:'☀️', badge:'new',  colors:['#f5f0e8','#c8a96e'], tags:['beauty','new'] },
  { id:20, name:'Suede Belt — Antique Brass',brand:'Maison Cuir',   category:'accessories', price:88,  originalPrice:null, rating:4.7, reviews:59,  emoji:'📿', badge:null,   colors:['#8b6940','#1a1612'], tags:['accessories'] },
  { id:21, name:'Chunky Knit Throw Blanket', brand:'Hearth & Holt', category:'home',        price:195, originalPrice:240, rating:4.9, reviews:142, emoji:'🧣', badge:'sale', colors:['#f5f0e8','#c8a96e','#9c8e84'], tags:['home'] },
  { id:22, name:'Midi Bias-Cut Slip Dress',  brand:'Atelier Maren', category:'clothing',    price:215, originalPrice:null, rating:4.8, reviews:97,  emoji:'👒', badge:'new',  colors:['#e8ddd0','#1a1612','#c8a96e'], tags:['clothing','new'] },
  { id:23, name:'Bamboo Face Towel Set',     brand:'Verdure Lab',   category:'beauty',      price:44,  originalPrice:null, rating:4.6, reviews:189, emoji:'🛁', badge:null,   colors:['#f5f0e8','#9c8e84'], tags:['beauty'] },
  { id:24, name:'Woven Leather Sandals',     brand:'Atelier Maren', category:'accessories', price:248, originalPrice:null, rating:4.9, reviews:83,  emoji:'👡', badge:'ltd',  colors:['#8b6940','#1a1612','#c8a96e'], tags:['accessories'] },
];

const TESTIMONIALS = [
  { stars:5, text:'Every piece I have from LUXE has become a true wardrobe staple. The linen dress I bought last summer has been through twelve washes and still looks flawless.', name:'Sophie K.', location:'Paris, France', avatar:'👩' },
  { stars:5, text:'The quality is extraordinary. You can feel that these are made with real care. The cashmere turtleneck is the softest thing I have ever worn.', name:'Amara L.', location:'Lagos, Nigeria', avatar:'🧕' },
  { stars:5, text:'Shipping was faster than expected and everything arrived beautifully packaged. The ceramics set is exactly as described — even more beautiful in person.', name:'Tomás R.', location:'Barcelona, Spain', avatar:'👨' },
  { stars:4, text:'I was a bit hesitant buying clothing online but the size guide was perfect. The fit and quality of the linen trousers are exactly what I was hoping for.', name:'Mei C.', location:'Tokyo, Japan', avatar:'👩‍🦱' },
  { stars:5, text:'I have been using the botanical facial oil for three months and my skin has never looked better. Simple, effective, no unnecessary ingredients.', name:'Priya S.', location:'Mumbai, India', avatar:'🧖' },
  { stars:5, text:'LUXE is the only brand I trust for gifts. The packaging is gorgeous, the quality speaks for itself, and customer service is always helpful.', name:'James W.', location:'London, UK', avatar:'👨‍💼' },
];

// ── STATE ─────────────────────────────────────────────────────────────────────
const state = {
  cart:      JSON.parse(localStorage.getItem('luxe_cart') || '[]'),
  wishlist:  JSON.parse(localStorage.getItem('luxe_wishlist') || '[]'),
  filter:    { category: 'all', price: 'all', search: '' },
  sort:      'featured',
  testimonialIndex: 0,
};

// ── UTILITIES ─────────────────────────────────────────────────────────────────
const $ = (s, ctx = document) => ctx.querySelector(s);
const $$ = (s, ctx = document) => [...ctx.querySelectorAll(s)];

function saveCart()    { localStorage.setItem('luxe_cart', JSON.stringify(state.cart)); }
function saveWishlist(){ localStorage.setItem('luxe_wishlist', JSON.stringify(state.wishlist)); }

function showToast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timeout);
  t._timeout = setTimeout(() => t.classList.remove('show'), 2800);
}

function formatPrice(n) { return '$' + n.toFixed(2); }

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(5 - full - (half ? 1 : 0));
}

// ── ANNOUNCEMENT BAR ──────────────────────────────────────────────────────────
$('.bar-close').addEventListener('click', () => {
  $('.announcement-bar').style.display = 'none';
});

// ── NAVBAR SCROLL ─────────────────────────────────────────────────────────────
window.addEventListener('scroll', () => {
  const navbar = $('#navbar');
  navbar.classList.toggle('scrolled', window.scrollY > 20);
  const btn = $('#back-to-top');
  btn.classList.toggle('visible', window.scrollY > 400);
}, { passive: true });

$('#back-to-top').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ── HAMBURGER / MOBILE MENU ───────────────────────────────────────────────────
$('#hamburger').addEventListener('click', () => {
  $('#mobile-menu').classList.toggle('open');
});
$$('.mobile-menu-inner a').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const f = a.dataset.filter;
    setCategory(f);
    $('#mobile-menu').classList.remove('open');
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
  });
});

// ── SEARCH ───────────────────────────────────────────────────────────────────
$('#search-toggle').addEventListener('click', () => {
  $('#search-overlay').classList.add('open');
  setTimeout(() => $('#search-input').focus(), 100);
});
$('#search-close').addEventListener('click', closeSearch);
$('#search-overlay').addEventListener('click', e => { if (e.target === $('#search-overlay')) closeSearch(); });

$('#search-input').addEventListener('input', e => {
  state.filter.search = e.target.value.toLowerCase();
  renderProducts();
});

$$('.suggestion-pill').forEach(pill => {
  pill.addEventListener('click', () => {
    setCategory(pill.dataset.filter);
    closeSearch();
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
  });
});

function closeSearch() {
  $('#search-overlay').classList.remove('open');
  $('#search-input').value = '';
  state.filter.search = '';
  renderProducts();
}

// ── SCROLL BUTTONS ────────────────────────────────────────────────────────────
document.querySelectorAll('[data-scroll]').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = document.getElementById(btn.dataset.scroll);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// ── CATEGORY FILTER ───────────────────────────────────────────────────────────
$$('.cat-card, .nav-link').forEach(el => {
  el.addEventListener('click', e => {
    e.preventDefault();
    const f = el.dataset.filter;
    if (f) {
      setCategory(f);
      document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    }
  });
});

$$('[data-filter].btn-primary, [data-filter].btn-ghost').forEach(btn => {
  btn.addEventListener('click', () => {
    setCategory(btn.dataset.filter);
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
  });
});

function setCategory(cat) {
  state.filter.category = cat;
  $$('.cat-card').forEach(c => c.classList.toggle('active', c.dataset.filter === cat));
  $$('.nav-link').forEach(c => c.classList.toggle('active', c.dataset.filter === cat));
  renderProducts();
}

// ── PRICE FILTER ──────────────────────────────────────────────────────────────
$$('.filter-chip[data-price]').forEach(chip => {
  chip.addEventListener('click', () => {
    $$('.filter-chip[data-price]').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    state.filter.price = chip.dataset.price;
    renderProducts();
  });
});

// ── SORT ──────────────────────────────────────────────────────────────────────
$('#sort-select').addEventListener('change', e => {
  state.sort = e.target.value;
  renderProducts();
});

// ── FILTER & SORT LOGIC ───────────────────────────────────────────────────────
function getFilteredProducts() {
  let list = [...PRODUCTS];

  if (state.filter.category !== 'all') {
    if (state.filter.category === 'new') {
      list = list.filter(p => p.tags.includes('new'));
    } else {
      list = list.filter(p => p.category === state.filter.category);
    }
  }

  if (state.filter.search) {
    const q = state.filter.search;
    list = list.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }

  const price = state.filter.price;
  if (price === 'low')  list = list.filter(p => p.price < 50);
  if (price === 'mid')  list = list.filter(p => p.price >= 50 && p.price <= 150);
  if (price === 'high') list = list.filter(p => p.price > 150);

  switch (state.sort) {
    case 'price-asc':  list.sort((a,b) => a.price - b.price); break;
    case 'price-desc': list.sort((a,b) => b.price - a.price); break;
    case 'newest':     list.sort((a,b) => (b.tags.includes('new') ? 1 : 0) - (a.tags.includes('new') ? 1 : 0)); break;
    case 'rating':     list.sort((a,b) => b.rating - a.rating); break;
  }

  return list;
}

// ── RENDER PRODUCTS ───────────────────────────────────────────────────────────
function renderProducts() {
  const products = getFilteredProducts();
  const grid = $('#products-grid');
  const noResults = $('#no-results');
  const countEl = $('#count-num');

  countEl.textContent = products.length;

  if (!products.length) {
    grid.innerHTML = '';
    noResults.style.display = 'block';
    return;
  }
  noResults.style.display = 'none';

  grid.innerHTML = products.map(p => {
    const isWishlisted = state.wishlist.includes(p.id);
    const discount = p.originalPrice ? Math.round((1 - p.price / p.originalPrice) * 100) : null;
    const badgeHTML = p.badge
      ? `<span class="product-badge badge-${p.badge}">${p.badge === 'new' ? 'New' : p.badge === 'sale' ? 'Sale' : 'Ltd'}</span>`
      : '';
    const swatchHTML = p.colors.map(c =>
      `<span class="swatch" style="background:${c}" title="${c}"></span>`
    ).join('');
    const origHTML = p.originalPrice
      ? `<span class="product-original">${formatPrice(p.originalPrice)}</span>
         <span class="product-discount">-${discount}%</span>`
      : '';

    return `
      <article class="product-card" data-id="${p.id}">
        <div class="product-image-wrap">
          <div class="product-image">${p.emoji}</div>
          ${badgeHTML}
          <div class="product-actions">
            <button class="quick-add-btn" data-id="${p.id}">Add to Cart</button>
            <button class="wishlist-card-btn ${isWishlisted ? 'active' : ''}" data-id="${p.id}" aria-label="Wishlist">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="${isWishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </button>
          </div>
        </div>
        <div class="product-info">
          <p class="product-brand">${p.brand}</p>
          <h3 class="product-name">${p.name}</h3>
          <div class="product-rating">
            <span class="stars">${'★'.repeat(Math.round(p.rating))}</span>
            <span class="review-count">(${p.reviews})</span>
          </div>
          <div class="product-price-row">
            <span class="product-price">${formatPrice(p.price)}</span>
            ${origHTML}
          </div>
          <div class="color-swatches">${swatchHTML}</div>
        </div>
      </article>
    `;
  }).join('');

  // Bind product events
  $$('.product-card').forEach(card => {
    const id = +card.dataset.id;
    card.addEventListener('click', e => {
      if (!e.target.closest('.quick-add-btn') && !e.target.closest('.wishlist-card-btn')) {
        openModal(id);
      }
    });
  });
  $$('.quick-add-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      addToCart(+btn.dataset.id);
    });
  });
  $$('.wishlist-card-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      toggleWishlist(+btn.dataset.id, btn);
    });
  });
}

// ── CART ──────────────────────────────────────────────────────────────────────
function addToCart(id, qty = 1) {
  const p = PRODUCTS.find(p => p.id === id);
  if (!p) return;
  const existing = state.cart.find(i => i.id === id);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({ id, name: p.name, brand: p.brand, price: p.price, emoji: p.emoji, qty });
  }
  saveCart();
  updateCartUI();
  showToast(`✦ ${p.name} added to cart`);
}

function removeFromCart(id) {
  state.cart = state.cart.filter(i => i.id !== id);
  saveCart();
  updateCartUI();
  renderCartDrawer();
}

function changeQty(id, delta) {
  const item = state.cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty < 1) return removeFromCart(id);
  saveCart();
  updateCartUI();
  renderCartDrawer();
}

function updateCartUI() {
  const total = state.cart.reduce((s, i) => s + i.qty, 0);
  const countEl = $('#cart-count');
  countEl.textContent = total;
  countEl.style.display = total > 0 ? 'flex' : 'none';
  $('#cart-item-count-label').textContent = `(${total})`;
}

function renderCartDrawer() {
  const items = $('#cart-items');
  const empty = $('#cart-empty');
  const footer = $('#cart-footer');

  if (!state.cart.length) {
    items.innerHTML = '';
    empty.style.display = 'block';
    footer.style.display = 'none';
    return;
  }

  empty.style.display = 'none';
  footer.style.display = 'flex';

  const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal >= 150 ? 'Free' : '$9.95';
  const shippingVal = subtotal >= 150 ? 0 : 9.95;
  const total = subtotal + shippingVal;

  $('#cart-subtotal').textContent = formatPrice(subtotal);
  $('#cart-shipping').textContent = shipping;
  $('#cart-total').textContent = formatPrice(total);

  items.innerHTML = state.cart.map(item => `
    <li class="cart-item">
      <div class="cart-item-thumb">${item.emoji}</div>
      <div>
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-meta">${item.brand} · ${formatPrice(item.price)}</p>
        <div class="cart-item-qty">
          <button class="qty-btn" data-id="${item.id}" data-delta="-1">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" data-id="${item.id}" data-delta="1">+</button>
          <button class="remove-item" data-id="${item.id}">Remove</button>
        </div>
      </div>
      <span class="cart-item-price">${formatPrice(item.price * item.qty)}</span>
    </li>
  `).join('');

  $$('.qty-btn').forEach(btn =>
    btn.addEventListener('click', () => changeQty(+btn.dataset.id, +btn.dataset.delta))
  );
  $$('.remove-item').forEach(btn =>
    btn.addEventListener('click', () => removeFromCart(+btn.dataset.id))
  );
}

// Open/close cart
$('#cart-toggle').addEventListener('click', openCart);
$('#cart-close').addEventListener('click', closeCart);
$('#cart-overlay').addEventListener('click', closeCart);
$('#cart-shop-btn')?.addEventListener('click', closeCart);
$('#cart-continue')?.addEventListener('click', closeCart);

function openCart() {
  renderCartDrawer();
  $('#cart-drawer').classList.add('open');
  $('#cart-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  $('#cart-drawer').classList.remove('open');
  $('#cart-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

// Promo code
$('#promo-apply').addEventListener('click', () => {
  const code = $('#promo-input').value.trim().toUpperCase();
  if (code === 'LUXE15') {
    showToast('🎉 15% discount applied!');
    $('#promo-input').value = '';
  } else {
    showToast('Invalid promo code');
  }
});

// Checkout
$('.checkout-btn')?.addEventListener('click', () => {
  showToast('🛍️ Redirecting to checkout…');
  setTimeout(closeCart, 1500);
});

// ── WISHLIST ──────────────────────────────────────────────────────────────────
function toggleWishlist(id, btn) {
  const idx = state.wishlist.indexOf(id);
  const p = PRODUCTS.find(p => p.id === id);
  if (idx === -1) {
    state.wishlist.push(id);
    btn?.classList.add('active');
    showToast(`♥ Added to wishlist`);
  } else {
    state.wishlist.splice(idx, 1);
    btn?.classList.remove('active');
    showToast(`Removed from wishlist`);
  }
  saveWishlist();
  const wCount = $('#wishlist-count');
  wCount.textContent = state.wishlist.length;
  wCount.style.display = state.wishlist.length > 0 ? 'flex' : 'none';
}

$('#wishlist-btn').addEventListener('click', () => {
  if (state.wishlist.length === 0) return showToast('Your wishlist is empty');
  showToast(`♥ You have ${state.wishlist.length} saved item${state.wishlist.length > 1 ? 's' : ''}`);
});

// ── PRODUCT MODAL ─────────────────────────────────────────────────────────────
function openModal(id) {
  const p = PRODUCTS.find(p => p.id === id);
  if (!p) return;
  const discount = p.originalPrice ? Math.round((1 - p.price / p.originalPrice) * 100) : null;
  const sizes = p.category === 'clothing'
    ? ['XS','S','M','L','XL']
    : p.category === 'accessories' && p.name.toLowerCase().includes('sandal')
      ? ['36','37','38','39','40','41']
      : null;

  const sizeHTML = sizes ? `
    <div class="modal-sizes">
      <h4>Select Size</h4>
      <div class="size-buttons">
        ${sizes.map((s,i) => `<button class="size-btn ${i===1?'active':''}">${s}</button>`).join('')}
      </div>
    </div>
  ` : '';

  $('#modal-inner').innerHTML = `
    <div class="modal-image">${p.emoji}</div>
    <div class="modal-details">
      <p class="modal-brand">${p.brand}</p>
      <h2 class="modal-name">${p.name}</h2>
      <div class="modal-rating">
        <span class="stars">${'★'.repeat(Math.round(p.rating))}</span>
        <span class="review-count">${p.rating} · ${p.reviews} reviews</span>
      </div>
      <p class="modal-price">${formatPrice(p.price)}${p.originalPrice ? `<span class="product-original" style="font-size:1.2rem;margin-left:.75rem">${formatPrice(p.originalPrice)}</span> <span class="product-discount">-${discount}%</span>` : ''}</p>
      <p class="modal-description">
        Handcrafted by artisan partners using sustainable, ethically-sourced materials. 
        Designed for longevity — made to be worn, not just owned. 
        ${p.category === 'beauty' ? 'Tested by dermatologists. Vegan and cruelty-free.' : 'Repairs offered for life on all garments.'}
      </p>
      ${sizeHTML}
      <button class="btn-primary modal-add-btn" data-id="${p.id}">Add to Cart</button>
    </div>
  `;

  $$('.size-btn', $('#modal-inner')).forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.size-btn', $('#modal-inner')).forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  $('.modal-add-btn', $('#modal-inner')).addEventListener('click', () => {
    addToCart(id);
    closeModal();
    openCart();
  });

  $('#modal-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  $('#modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

$('#modal-close').addEventListener('click', closeModal);
$('#modal-overlay').addEventListener('click', e => {
  if (e.target === $('#modal-overlay')) closeModal();
});

// ── TESTIMONIALS ──────────────────────────────────────────────────────────────
function renderTestimonials() {
  const track = $('#testimonials-track');
  const dots  = $('#testimonials-dots');

  track.innerHTML = TESTIMONIALS.map(t => `
    <div class="testimonial-card">
      <div class="testimonial-stars">${'★'.repeat(t.stars)}</div>
      <p class="testimonial-text">"${t.text}"</p>
      <div class="testimonial-author">
        <div class="author-avatar">${t.avatar}</div>
        <div>
          <p class="author-name">${t.name}</p>
          <p class="author-location">${t.location}</p>
        </div>
      </div>
    </div>
  `).join('');

  dots.innerHTML = TESTIMONIALS.map((_, i) =>
    `<button class="dot ${i === 0 ? 'active' : ''}" data-index="${i}" aria-label="Review ${i+1}"></button>`
  ).join('');

  $$('.dot').forEach(dot => {
    dot.addEventListener('click', () => goToTestimonial(+dot.dataset.index));
  });

  autoSlide();
}

function goToTestimonial(i) {
  state.testimonialIndex = i;
  const card = document.querySelector('.testimonial-card');
  if (!card) return;
  const cardW = card.offsetWidth + 24;
  $('#testimonials-track').style.transform = `translateX(-${i * cardW}px)`;
  $$('.dot').forEach((d, idx) => d.classList.toggle('active', idx === i));
}

function autoSlide() {
  setInterval(() => {
    const next = (state.testimonialIndex + 1) % TESTIMONIALS.length;
    goToTestimonial(next);
  }, 4500);
}

// ── NEWSLETTER ────────────────────────────────────────────────────────────────
$('#newsletter-form').addEventListener('submit', e => {
  e.preventDefault();
  const email = e.target.querySelector('input[type="email"]').value;
  showToast(`✦ Subscribed! Welcome to LUXE, ${email.split('@')[0]}.`);
  e.target.reset();
});

// ── INTERSECTION OBSERVER (animate-in) ────────────────────────────────────────
const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

function observeElements() {
  $$('.product-card, .testimonial-card, .featured-right, .newsletter-inner').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity .6s var(--ease-out), transform .6s var(--ease-out)';
    io.observe(el);
  });
}

// ── RESET FILTERS ─────────────────────────────────────────────────────────────
function resetFilters() {
  state.filter = { category: 'all', price: 'all', search: '' };
  state.sort = 'featured';
  $$('.cat-card').forEach(c => c.classList.toggle('active', c.dataset.filter === 'all'));
  $$('.filter-chip[data-price]').forEach(c => c.classList.toggle('active', c.dataset.price === 'all'));
  $('#sort-select').value = 'featured';
  renderProducts();
}
window.resetFilters = resetFilters;

// ── INIT ──────────────────────────────────────────────────────────────────────
function init() {
  renderProducts();
  renderTestimonials();
  updateCartUI();

  // Restore wishlist badge
  const wCount = $('#wishlist-count');
  wCount.textContent = state.wishlist.length;
  wCount.style.display = state.wishlist.length > 0 ? 'flex' : 'none';

  setTimeout(observeElements, 100);
}

document.addEventListener('DOMContentLoaded', init);
