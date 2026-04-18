/* ═══════════════════════════════════════════════════════
   SABLE — Digital Couture · main.js
═══════════════════════════════════════════════════════ */

/* ── LOADER ────────────────────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('done');
  }, 2600);
});

/* ── CURSOR ────────────────────────────────────────── */
const cursorEl = document.getElementById('cursor');
const curDot   = cursorEl.querySelector('.cur-dot');
const curRing  = cursorEl.querySelector('.cur-ring');
const curLabel = cursorEl.querySelector('.cur-label');

let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
  curDot.style.left = mx + 'px';
  curDot.style.top  = my + 'px';
});

(function rafCursor() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  curRing.style.left = rx + 'px';
  curRing.style.top  = ry + 'px';
  curLabel.style.left = rx + 'px';
  curLabel.style.top  = ry + 'px';
  requestAnimationFrame(rafCursor);
})();

// Hover state for interactive elements
document.querySelectorAll('a, button, .bento-card, .p-card, .vault-card, .lb-slide').forEach(el => {
  el.addEventListener('mouseenter', () => {
    document.body.classList.add('ch');
    const label = el.dataset.cursor || '';
    curLabel.textContent = label;
  });
  el.addEventListener('mouseleave', () => {
    document.body.classList.remove('ch');
    curLabel.textContent = '';
  });
});

/* ── MAGNETIC BUTTONS ───────────────────────────────── */
document.querySelectorAll('.mag-btn').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const r = btn.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width  / 2) * 0.18;
    const y = (e.clientY - r.top  - r.height / 2) * 0.25;
    btn.style.transform = `translate(${x}px, ${y}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
  });
});

/* ── NAV SCROLL ─────────────────────────────────────── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

/* ── TICKER DUPLICATE ───────────────────────────────── */
const ticker = document.getElementById('tickerTrack');
ticker.innerHTML += ticker.innerHTML;

/* ── SCROLL REVEAL ──────────────────────────────────── */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('on');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── COUNTER ANIMATION ──────────────────────────────── */
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.sn').forEach(el => {
        const target = +el.dataset.target;
        let curr = 0;
        const step = target / 40;
        const timer = setInterval(() => {
          curr = Math.min(curr + step, target);
          el.textContent = Math.floor(curr);
          if (curr >= target) clearInterval(timer);
        }, 40);
      });
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

const statsCard = document.querySelector('.b-stats');
if (statsCard) counterObserver.observe(statsCard);

/* ── HORIZONTAL LOOKBOOK ────────────────────────────── */
const lbWrap  = document.querySelector('.lookbook-wrap');
const lbTrack = document.getElementById('lbTrack');
const lbProg  = document.getElementById('lbProg');
const lbCur   = document.getElementById('lbCur');

function updateLookbook() {
  if (!lbWrap) return;
  const rect     = lbWrap.getBoundingClientRect();
  const total    = lbWrap.offsetHeight - window.innerHeight;
  const progress = Math.max(0, Math.min(1, -rect.top / total));

  const maxShift = lbTrack.scrollWidth - window.innerWidth;
  lbTrack.style.transform = `translateX(-${progress * maxShift}px)`;

  // Progress bar
  lbProg.style.transform = `scaleX(${progress})`;

  // Slide counter
  const slide = Math.min(5, Math.ceil(progress * 5) || 1);
  lbCur.textContent = String(slide).padStart(2, '0');
}

window.addEventListener('scroll', updateLookbook, { passive: true });
updateLookbook();

/* ── PRICE SLIDER ───────────────────────────────────── */
const priceRange = document.getElementById('priceRange');
const priceOut   = document.getElementById('priceOut');

priceRange.addEventListener('input', () => {
  const val = priceRange.value;
  const pct = ((val - 10000) / (80000 - 10000)) * 100;
  priceRange.style.setProperty('--rng', pct + '%');
  priceOut.textContent = '₹' + Number(val).toLocaleString('en-IN');
  applyFilters();
});

/* ── PRODUCT DATA ───────────────────────────────────── */
const products = [
  { id:1,  name:'Noir Trench Coat',        cat:'outerwear', price:52000, tag:'new',     color:'#1c0f08', img:'images/sable_lookbook_1.png' },
  { id:2,  name:'Sable Silk Midi Dress',   cat:'dresses',   price:38500, tag:'limited', color:'#1a0c0a', img:'images/sable_lookbook_2.png' },
  { id:3,  name:'Obsidian Leather Jacket', cat:'outerwear', price:64000, tag:null,      color:'#0e0e0e', img:'images/sable_jacket.png' },
  { id:4,  name:'Silver Mesh Bodysuit',    cat:'tops',      price:18900, tag:'new',     color:'#0e1018', img:'images/sable_lookbook_3.png' },
  { id:5,  name:'Void Black Blazer',       cat:'outerwear', price:42500, tag:null,      color:'#101010', img:'images/sable_lookbook_4.png' },
  { id:6,  name:'Crystal Pleated Skirt',   cat:'bottoms',   price:24000, tag:'sale',    price2:31000, color:'#0e1018', img:'images/sable_skirt.png' },
  { id:7,  name:'Carbon Fiber Boots',      cat:'footwear',  price:36000, tag:'limited', color:'#141414', img:'images/sable_boots.png' },
  { id:8,  name:'Rose Gold Chain Belt',    cat:'footwear',  price:14800, tag:'new',     color:'#1c100a', img:'images/sable_belt.png' },
  { id:9,  name:'Shadow Wrap Skirt',       cat:'bottoms',   price:19500, tag:null,      color:'#0c0c10', img:'images/sable_wrap.png' },
  { id:10, name:'Noir Silk Blouse',        cat:'tops',      price:22000, tag:'new',     color:'#080810', img:'images/sable_blouse.png' },
  { id:11, name:'Oversized Charcoal Coat', cat:'outerwear', price:58000, tag:null,      color:'#181818', img:'images/sable_coat.png' },
  { id:12, name:'Velvet Evening Gown',     cat:'dresses',   price:72000, tag:'limited', color:'#140810', img:'images/sable_gown.png' },
];

const vaultItems = [
  { id:201, name:'Rose Gold Evening Gown',    price:78000, color:'#2a1410', img:'images/sable_lookbook_2.png' },
  { id:202, name:'Diamond Cut Jacket',        price:94000, color:'#0e0e0e', img:'images/sable_jacket.png' },
  { id:203, name:'Liquid Silver Bodysuit',    price:48000, color:'#0e1018', img:'images/sable_lookbook_3.png' },
];

let activeCat  = 'all';

/* ── SKELETON LOADER ────────────────────────────────── */
function showSkeletons(count = 8) {
  const grid = document.getElementById('productGrid');
  grid.innerHTML = Array(count).fill(0).map(() => `
    <div class="p-card p-card-skeleton">
      <div class="sk-img skeleton"></div>
      <div class="sk-line skeleton"></div>
      <div class="sk-line-short skeleton"></div>
    </div>
  `).join('');
}

/* ── RENDER PRODUCTS ────────────────────────────────── */
function renderProducts(list) {
  const grid  = document.getElementById('productGrid');
  const noRes = document.getElementById('noResults');

  if (!list.length) {
    grid.innerHTML = '';
    noRes.style.display = 'block';
    return;
  }
  noRes.style.display = 'none';

  grid.innerHTML = list.map((p, i) => `
    <div class="p-card reveal" style="transition-delay:${i * 0.04}s"
         data-cursor="View" data-id="${p.id}">
      <div class="p-card-inner">
        <div class="p-img" style="background:linear-gradient(145deg,${p.color}ff,${p.color}88);">
          <img src="${p.img}" alt="${p.name}" loading="lazy">
          <span class="p-img-label">${p.name.split(' ').slice(-1)[0]}</span>
        </div>
        <div class="p-shine"></div>
        ${p.tag ? `<span class="p-tag tg-${p.tag}">${p.tag}</span>` : ''}
        <div class="p-actions">
          <button class="p-add add-btn"
            data-id="${p.id}" data-name="${p.name}" data-price="${p.price}" data-color="${p.color}">
            Add to Cart
          </button>
          <button class="p-wish">♡</button>
        </div>
      </div>
      <div class="p-info">
        <div class="p-cat">${p.cat}</div>
        <div class="p-name">${p.name}</div>
        <div class="p-price-row">
          <span class="p-price">₹${Number(p.price).toLocaleString('en-IN')}</span>
          ${p.price2 ? `<span class="p-price-og">₹${Number(p.price2).toLocaleString('en-IN')}</span>` : ''}
        </div>
      </div>
    </div>
  `).join('');

  // Re-observe for reveal
  grid.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // 3D tilt effect
  grid.querySelectorAll('.p-card').forEach(card => {
    const inner = card.querySelector('.p-card-inner');
    const shine = card.querySelector('.p-shine');

    card.addEventListener('mousemove', e => {
      const r = inner.getBoundingClientRect();
      const x = (e.clientX - r.left)  / r.width;   // 0→1
      const y = (e.clientY - r.top)   / r.height;  // 0→1
      const rX = (0.5 - y) * 18;
      const rY = (x - 0.5) * 18;
      inner.style.transform = `perspective(800px) rotateX(${rX}deg) rotateY(${rY}deg) scale3d(1.02,1.02,1.02)`;
      shine.style.background = `radial-gradient(circle at ${x*100}% ${y*100}%, rgba(196,145,110,0.15), transparent 55%)`;
    });
    card.addEventListener('mouseleave', () => {
      inner.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale3d(1,1,1)';
      shine.style.background = '';
    });
  });

  // Add to cart bindings
  grid.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      addToCart({ id: +btn.dataset.id, name: btn.dataset.name, price: +btn.dataset.price, color: btn.dataset.color });
    });
  });

  // Re-bind cursor hover
  grid.querySelectorAll('a, button, .p-card').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('ch'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('ch'));
  });
}

/* ── FILTERS ────────────────────────────────────────── */
function applyFilters() {
  const maxPrice = +priceRange.value;
  const sortVal  = document.getElementById('sortSel').value;

  let list = products.filter(p =>
    (activeCat === 'all' || p.cat === activeCat) && p.price <= maxPrice
  );
  if (sortVal === 'asc')  list.sort((a,b) => a.price - b.price);
  if (sortVal === 'desc') list.sort((a,b) => b.price - a.price);
  if (sortVal === 'new')  list.reverse();

  renderProducts(list);
}

document.getElementById('catFilters').addEventListener('click', e => {
  const btn = e.target.closest('.fil');
  if (!btn) return;
  document.querySelectorAll('.fil').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  activeCat = btn.dataset.cat;
  applyFilters();
});
document.getElementById('sortSel').addEventListener('change', applyFilters);

// Initial render — show skeletons briefly for polish
showSkeletons(8);
setTimeout(() => renderProducts(products), 600);

/* ── BENTO QUICK ADDS ───────────────────────────────── */
document.querySelectorAll('.bento-quick').forEach(btn => {
  btn.addEventListener('click', e => {
    e.stopPropagation();
    addToCart({ id: +btn.dataset.id, name: btn.dataset.name, price: +btn.dataset.price, color: btn.dataset.color });
  });
});

/* ── CART STATE ─────────────────────────────────────── */
let cart = [];

function addToCart(item) {
  const size = item.size || 'One Size';
  const cartId = item.id + '_' + size;
  const existing = cart.find(c => c.cartId === cartId);
  existing ? existing.qty++ : cart.push({ ...item, cartId, size, qty: 1 });
  updateCartUI();
  openCart();
  showToast(`${item.name} added to cart`);
}

function removeFromCart(cartId) {
  cart = cart.filter(c => c.cartId !== cartId);
  updateCartUI();
}

function changeQty(cartId, delta) {
  const item = cart.find(c => c.cartId === cartId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(cartId);
  else updateCartUI();
}

function updateCartUI() {
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const count = cart.reduce((s, c) => s + c.qty, 0);

  // Badge
  const badge = document.getElementById('cartBadge');
  badge.textContent = count;
  badge.classList.remove('bump');
  void badge.offsetWidth;
  badge.classList.add('bump');

  // Header count
  const cdCount = document.getElementById('cdCount');
  cdCount.textContent = count > 0 ? `(${count})` : '';

  // Subtotal
  document.getElementById('cdTotal').textContent = '₹' + total.toLocaleString('en-IN');

  // Items
  const body = document.getElementById('cdBody');
  if (!cart.length) {
    body.innerHTML = `<div class="cd-empty"><div class="cd-empty-icon">◈</div><p>Your cart is a void.<br>Fill it with something extraordinary.</p></div>`;
    return;
  }

  body.innerHTML = cart.map(item => `
    <div class="cd-item">
      <div class="cd-img" style="background:linear-gradient(145deg,${item.color}99,${item.color}44);">
        ${item.img ? `<img src="${item.img}" alt="${item.name}" style="width:100%;height:100%;object-fit:cover;">` : `<span>${item.name.split(' ').slice(-1)}</span>`}
      </div>
      <div class="cd-details">
        <div class="cd-iname">${item.name}</div>
        <div class="cd-imeta">${item.size} · Luxury</div>
        <div class="cd-qty">
          <button class="cd-q-btn" data-cid="${item.cartId}" data-d="-1">−</button>
          <span class="cd-qn">${item.qty}</span>
          <button class="cd-q-btn" data-cid="${item.cartId}" data-d="1">+</button>
        </div>
        <div class="cd-iprice">₹${(item.price * item.qty).toLocaleString('en-IN')}</div>
      </div>
      <button class="cd-rm" data-cid="${item.cartId}">✕</button>
    </div>
  `).join('');

  body.querySelectorAll('.cd-q-btn').forEach(btn => {
    btn.addEventListener('click', () => changeQty(btn.dataset.cid, +btn.dataset.d));
  });
  body.querySelectorAll('.cd-rm').forEach(btn => {
    btn.addEventListener('click', () => removeFromCart(btn.dataset.cid));
  });
}

/* ── CART DRAWER ────────────────────────────────────── */
function openCart() {
  document.getElementById('cartDrawer').classList.add('on');
  document.getElementById('overlay').classList.add('on');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  document.getElementById('cartDrawer').classList.remove('on');
  if(!document.getElementById('wishlistDrawer').classList.contains('on') && !document.getElementById('quickView').classList.contains('on') && !document.getElementById('checkoutModal').classList.contains('on')) {
    document.getElementById('overlay').classList.remove('on');
    document.body.style.overflow = '';
  }
}

document.getElementById('cartBtn').addEventListener('click', openCart);
document.getElementById('cartClose').addEventListener('click', closeCart);
document.getElementById('overlay').addEventListener('click', closeCart);
document.getElementById('contShop').addEventListener('click', closeCart);

/* ── VAULT ──────────────────────────────────────────── */
const VAULT_CODE = 'SABLE25';
const vaultInput  = document.getElementById('vaultInput');
const vaultError  = document.getElementById('vaultError');
const vaultLocked = document.getElementById('vaultLocked');
const vaultOpen   = document.getElementById('vaultOpen');

function attemptVault() {
  const code = vaultInput.value.trim().toUpperCase();
  if (code === VAULT_CODE) {
    vaultError.classList.remove('show');
    vaultLocked.style.transition = 'opacity 0.6s, transform 0.6s';
    vaultLocked.style.opacity = '0';
    vaultLocked.style.transform = 'scale(0.96)';
    setTimeout(() => {
      vaultLocked.style.display = 'none';
      vaultOpen.style.display = 'block';
      renderVaultItems();
      showToast('Vault access granted ◈');
    }, 700);
  } else {
    vaultError.classList.add('show');
    vaultInput.style.borderColor = '#e05050';
    setTimeout(() => {
      vaultError.classList.remove('show');
      vaultInput.style.borderColor = '';
      vaultInput.value = '';
    }, 2500);
  }
}

document.getElementById('vaultSubmit').addEventListener('click', attemptVault);
vaultInput.addEventListener('keydown', e => { if (e.key === 'Enter') attemptVault(); });

/* ── VAULT EMAIL CAPTURE ────────────────────────────── */
function requestVaultAccess() {
  const emailInput = document.getElementById('vaultEmailInput');
  const email = emailInput.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    emailInput.style.borderColor = '#e05050';
    setTimeout(() => emailInput.style.borderColor = '', 1500);
    return;
  }
  showToast('Access request received! You\'ll hear from us within 24h.');
  emailInput.value = '';
  emailInput.style.borderColor = '#b8943f';
  setTimeout(() => emailInput.style.borderColor = '', 2000);
}

function renderVaultItems() {
  const grid = document.getElementById('vaultProducts');
  grid.innerHTML = vaultItems.map(item => `
    <div class="vault-card">
      <div class="vc-img" style="background:linear-gradient(145deg,${item.color}ee,${item.color}88);">
        <img src="${item.img}" alt="${item.name}" loading="lazy">
        <span class="vc-img-label">${item.name.split(' ').slice(-1)}</span>
      </div>
      <div class="vc-info">
        <div class="vc-name">${item.name}</div>
        <div class="vc-price">₹${Number(item.price).toLocaleString('en-IN')}</div>
      </div>
    </div>
  `).join('');

  grid.querySelectorAll('.vault-card').forEach(c => {
    c.addEventListener('mouseenter', () => document.body.classList.add('ch'));
    c.addEventListener('mouseleave', () => document.body.classList.remove('ch'));
  });
}

/* ── AI STYLIST ─────────────────────────────────────── */
const stylistBtn   = document.getElementById('stylistBtn');
const stylistPanel = document.getElementById('stylistPanel');
const stylistClose = document.getElementById('stylistClose');
const spMsgs       = document.getElementById('spMsgs');
const spInput      = document.getElementById('spInput');
const spSend       = document.getElementById('spSend');
const spChips      = document.getElementById('spChips');

const stylistResponses = {
  formal: `For formal occasions I'd suggest our **Noir Trench Coat** layered over the **Velvet Evening Gown** — commanding without effort. Add the Rose Gold Chain Belt to break the silhouette. Total look: approx ₹1,38,800.`,
  evening: `An evening look demands drama. Start with the **Velvet Evening Gown** in deep shadow. Layer with the **Obsidian Leather Jacket** for edge. The contrast of soft and structured is peak couture.`,
  minimal: `Minimalism at SABLE means the **Void Black Blazer** with the **Crystal Pleated Skirt**. No colour. No noise. Just proportion and intention. Pair with the Carbon Fiber Boots.`,
  casual: `For casual wear — the **Noir Silk Blouse** with **Shadow Wrap Skirt** in charcoal. Effortless but unmistakably intentional. Add the Rose Gold Chain Belt for a touch of warmth.`,
  new: `Our newest arrivals: the **Noir Silk Blouse**, **Silver Mesh Bodysuit**, and **Rose Gold Chain Belt** — all part of the SS 2025 debut drop. The bodysuit especially is already near sold-out.`,
  avant: `For the fearless — the **Silver Mesh Bodysuit** alone, with the **Crystal Pleated Skirt**. Or try the **Oversized Charcoal Coat** belted at the waist with nothing underneath. Architecture, not just fashion.`,
  budget: `Exceptional value in the SABLE line: the **Rose Gold Chain Belt** at ₹14,800 and **Silver Mesh Bodysuit** at ₹18,900 deliver maximum impact. Mix with wardrobe staples you already own.`,
  default: `A refined question. Tell me more — are we dressing for day or night? A structured event or fluid occasion? The more context you give me, the more precisely I can curate your look from our current collection.`,
};

function matchResponse(text) {
  const t = text.toLowerCase();
  if (/formal|office|meeting|work/.test(t)) return stylistResponses.formal;
  if (/evening|gala|dinner|night|party/.test(t)) return stylistResponses.evening;
  if (/minimal|simple|clean|understated/.test(t)) return stylistResponses.minimal;
  if (/casual|weekend|day|easy/.test(t)) return stylistResponses.casual;
  if (/new|arrival|latest|recent|drop/.test(t)) return stylistResponses.new;
  if (/avant|experimental|bold|daring|edge/.test(t)) return stylistResponses.avant;
  if (/budget|cheap|affordable|value/.test(t)) return stylistResponses.budget;
  return stylistResponses.default;
}

function addMsg(text, isUser = false) {
  const div = document.createElement('div');
  div.className = 'sp-msg ' + (isUser ? 'user' : 'bot');
  div.innerHTML = `<div class="sp-bubble">${text.replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>').replace(/\n/g,'<br>')}</div>`;
  spMsgs.appendChild(div);
  spMsgs.scrollTop = spMsgs.scrollHeight;
  return div;
}

function sendStylistMsg(text) {
  if (!text.trim()) return;
  addMsg(text, true);
  spInput.value = '';
  spChips.style.display = 'none';

  // Typing indicator
  const typing = addMsg('', false);
  typing.classList.add('sp-typing');

  setTimeout(() => {
    typing.remove();
    addMsg(matchResponse(text));
  }, 1200 + Math.random() * 600);
}

stylistBtn.addEventListener('click', () => {
  stylistPanel.classList.toggle('on');
});
stylistClose.addEventListener('click', () => stylistPanel.classList.remove('on'));
spSend.addEventListener('click', () => sendStylistMsg(spInput.value));
spInput.addEventListener('keydown', e => { if (e.key === 'Enter') sendStylistMsg(spInput.value); });
spChips.querySelectorAll('.sp-chip').forEach(chip => {
  chip.addEventListener('click', () => sendStylistMsg(chip.dataset.q));
});

/* ── NEWSLETTER ─────────────────────────────────────── */
document.getElementById('nlForm').addEventListener('submit', e => {
  e.preventDefault();
  showToast('Welcome to the inner circle ◈');
  e.target.reset();
});

/* ── TOAST ──────────────────────────────────────────── */
function showToast(msg) {
  const tc = document.getElementById('toasts');
  const t  = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = `<span class="toast-dot">◈</span> ${msg}`;
  tc.appendChild(t);
  setTimeout(() => {
    t.classList.add('out');
    t.addEventListener('animationend', () => t.remove(), { once: true });
  }, 3200);
}

/* ── SEARCH OVERLAY ─────────────────────────────────── */
const searchOverlay = document.getElementById('searchOverlay');
const soInput = document.getElementById('soInput');
const soResults = document.getElementById('soResults');

document.getElementById('searchBtn').addEventListener('click', () => {
  searchOverlay.classList.add('on');
  soInput.value = '';
  soResults.innerHTML = '<div class="so-empty">Begin typing to discover...</div>';
  setTimeout(() => soInput.focus(), 100);
  document.body.style.overflow = 'hidden';
});
document.getElementById('searchClose').addEventListener('click', closeSearch);

function closeSearch() {
  searchOverlay.classList.remove('on');
  document.body.style.overflow = '';
}

soInput.addEventListener('input', e => {
  const v = e.target.value.toLowerCase().trim();
  if (!v) {
    soResults.innerHTML = '<div class="so-empty">Begin typing to discover...</div>';
    return;
  }
  const filtered = products.filter(p => p.name.toLowerCase().includes(v) || p.cat.toLowerCase().includes(v));
  if (filtered.length === 0) {
    soResults.innerHTML = '<div class="so-empty">No pieces found in the archive.</div>';
    return;
  }
  soResults.innerHTML = `<div class="products-grid" style="grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));">
    ${filtered.map(p => `
      <div class="p-card fil-card" data-id="${p.id}" style="cursor:pointer; border:none;">
        <div class="p-card-inner">
           <img src="${p.img}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;">
        </div>
        <div class="p-info"><div class="p-name">${p.name}</div><div class="p-price">₹${p.price.toLocaleString('en-IN')}</div></div>
      </div>
    `).join('')}
  </div>`;
  
  soResults.querySelectorAll('.fil-card').forEach(card => {
    card.addEventListener('click', () => {
      closeSearch();
      openQuickView(+card.dataset.id);
    });
  });
});

/* ── WISHLIST DRAWER ────────────────────────────────── */
let wishlist = [];
const wishlistDrawer = document.getElementById('wishlistDrawer');
const wdBody = document.getElementById('wdBody');
const wdCount = document.getElementById('wdCount');
const wishlistBadge = document.getElementById('wishlistBadge');

document.getElementById('wishlistBtn').addEventListener('click', () => {
  wishlistDrawer.classList.add('on');
  document.getElementById('overlay').classList.add('on');
  document.body.style.overflow = 'hidden';
});
document.getElementById('wishlistClose').addEventListener('click', closeWishlist);

function closeWishlist() {
  wishlistDrawer.classList.remove('on');
  if(!document.getElementById('cartDrawer').classList.contains('on') && !document.getElementById('quickView').classList.contains('on') && !document.getElementById('checkoutModal').classList.contains('on')) {
    document.getElementById('overlay').classList.remove('on');
    document.body.style.overflow = '';
  }
}
document.getElementById('overlay').addEventListener('click', closeWishlist);

function toggleWishlist(id) {
  const idx = wishlist.findIndex(w => w === id);
  if (idx > -1) {
    wishlist.splice(idx, 1);
    showToast('Removed from wishlist');
  } else {
    wishlist.push(id);
    showToast('Saved to wishlist');
  }
  updateWishlistUI();
}

function updateWishlistUI() {
  wishlistBadge.textContent = wishlist.length;
  wishlistBadge.style.display = wishlist.length ? 'flex' : 'none';
  wdCount.textContent = wishlist.length ? `(${wishlist.length})` : '';

  // Update heart buttons in grid
  document.querySelectorAll('.p-wish').forEach(btn => {
    if (wishlist.includes(+btn.dataset.id)) btn.classList.add('active');
    else btn.classList.remove('active');
  });

  if (!wishlist.length) {
    wdBody.innerHTML = `<div class="cd-empty"><div class="cd-empty-icon">♡</div><p>Your wishlist is empty.<br>Save pieces for later.</p></div>`;
    return;
  }

  const wItems = wishlist.map(id => products.find(p => p.id === id) || vaultItems.find(p => p.id === id)).filter(Boolean);
  
  wdBody.innerHTML = wItems.map(item => `
    <div class="cd-item">
      <div class="cd-img"><img src="${item.img}" style="width:100%;height:100%;object-fit:cover;"></div>
      <div class="cd-details">
        <div class="cd-iname">${item.name}</div>
        <div class="cd-iprice">₹${Number(item.price).toLocaleString('en-IN')}</div>
      </div>
      <button class="cd-rm" data-id="${item.id}">✕</button>
    </div>
  `).join('');

  wdBody.querySelectorAll('.cd-rm').forEach(btn => {
    btn.addEventListener('click', () => toggleWishlist(+btn.dataset.id));
  });
}

// Delegate wishlist toggle clicks on main body
document.body.addEventListener('click', e => {
  const wBtn = e.target.closest('.p-wish');
  if (wBtn) {
    e.stopPropagation();
    toggleWishlist(+wBtn.dataset.id);
  }
});

/* ── QUICK VIEW MODAL & BESPOKE SIZING ──────────────── */
const quickView = document.getElementById('quickView');
const qvImg = document.getElementById('qvImg');
const qvCat = document.getElementById('qvCat');
const qvTitle = document.getElementById('qvTitle');
const qvPrice = document.getElementById('qvPrice');
const qvAddBtn = document.getElementById('qvAddBtn');
let currentQvSize = 'S';
let currentQvItem = null;

document.getElementById('qvClose').addEventListener('click', closeQuickView);
document.getElementById('overlay').addEventListener('click', closeQuickView);

function closeQuickView() {
  quickView.classList.remove('on');
  if(!document.getElementById('cartDrawer').classList.contains('on') && !document.getElementById('wishlistDrawer').classList.contains('on') && !document.getElementById('checkoutModal').classList.contains('on')) {
    document.getElementById('overlay').classList.remove('on');
    document.body.style.overflow = '';
  }
}

/* Colour variants per category */
const categoryColors = {
  outerwear:   [{ name:'Noir Black', hex:'#0e0e0e' }, { name:'Obsidian', hex:'#141414' }, { name:'Slate Grey', hex:'#3a3a3a' }],
  dresses:     [{ name:'Void Black', hex:'#0a0a0a' }, { name:'Midnight Blue', hex:'#0d0d1a' }, { name:'Rose Gold', hex:'#a06050' }],
  tops:        [{ name:'Carbon', hex:'#1a1a1a' }, { name:'Silver Mesh', hex:'#888' }, { name:'Ivory', hex:'#e8e4dc' }],
  bottoms:     [{ name:'Noir Black', hex:'#0e0e0e' }, { name:'Crystal', hex:'#c0b8c8' }, { name:'Deep Plum', hex:'#2a1028' }],
  footwear:    [{ name:'Carbon Black', hex:'#141414' }, { name:'Gunmetal', hex:'#444' }],
  accessories: [{ name:'Rose Gold', hex:'#b06040' }, { name:'Silver', hex:'#aaa' }, { name:'Black', hex:'#111' }],
};
let currentQvColor = null;

function openQuickView(id) {
  currentQvItem = products.find(p => p.id === id) || vaultItems.find(p => p.id === id);
  if(!currentQvItem) return;

  qvImg.src = currentQvItem.img;
  qvCat.textContent = currentQvItem.cat;
  qvTitle.textContent = currentQvItem.name;
  qvPrice.textContent = '₹' + Number(currentQvItem.price).toLocaleString('en-IN');
  qvAddBtn.textContent = 'Add to Cart — ₹' + Number(currentQvItem.price).toLocaleString('en-IN');

  document.querySelectorAll('.qv-sz').forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.sz === 'S') btn.classList.add('active');
  });
  currentQvSize = 'S';

  // Render color swatches
  const colors = categoryColors[currentQvItem.cat] || categoryColors.accessories;
  currentQvColor = colors[0].name;
  const colorContainer = document.getElementById('qvColorOptions');
  colorContainer.innerHTML = colors.map((c, i) => `
    <button class="qv-color-swatch${i === 0 ? ' active' : ''}"
      onclick="selectQvColor(this, '${c.name}')"
      title="${c.name}"
      style="width:28px;height:28px;border-radius:50%;background:${c.hex};border:2px solid ${i === 0 ? '#b8943f' : 'rgba(255,255,255,0.2)'};cursor:pointer;transition:border-color 0.2s;"></button>
  `).join('');

  // Show color label
  const colorSection = document.getElementById('qvColorSection');
  const colorLabel = colorSection.querySelector('.qvs-label');
  colorLabel.textContent = `Colour: ${currentQvColor}`;

  quickView.classList.add('on');
  document.getElementById('overlay').classList.add('on');
  document.body.style.overflow = 'hidden';
}

function selectQvColor(btn, colorName) {
  document.querySelectorAll('.qv-color-swatch').forEach(b => b.style.borderColor = 'rgba(255,255,255,0.2)');
  btn.style.borderColor = '#b8943f';
  currentQvColor = colorName;
  document.querySelector('#qvColorSection .qvs-label').textContent = `Colour: ${colorName}`;
}

// Select size inside Quick View
document.querySelectorAll('.qv-sz').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.qv-sz').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentQvSize = btn.dataset.sz;
  });
});

qvAddBtn.addEventListener('click', () => {
  if (currentQvItem) {
    addToCart({ ...currentQvItem, size: currentQvSize });
    closeQuickView();
  }
});

// Hijack clicks on product images to open quick view instead of doing nothing
document.addEventListener('click', e => {
  const card = e.target.closest('.p-card');
  const addBtn = e.target.closest('.add-btn');
  const wBtn = e.target.closest('.p-wish');
  if (card && !addBtn && !wBtn) {
    const id = card.querySelector('.add-btn')?.dataset.id;
    if (id) {
      e.stopPropagation();
      openQuickView(+id);
    }
  }
});

/* ── CHECKOUT FLOW ──────────────────────────────────── */
const checkoutModal = document.getElementById('checkoutModal');
const coPanes = document.querySelectorAll('.co-pane');
const coSteps = document.querySelectorAll('.co-step');
let currentCoStep = 1;

document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (!cart.length) return showToast('Your cart is empty.');
  closeCart();
  
  // reset checkout
  currentCoStep = 1;
  updateCoStep();
  
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  document.getElementById('coPayAmt').textContent = '• ₹' + total.toLocaleString('en-IN');

  checkoutModal.classList.add('on');
  document.getElementById('overlay').classList.add('on');
  document.body.style.overflow = 'hidden';
});

document.getElementById('coClose').addEventListener('click', closeCheckout);
document.getElementById('overlay').addEventListener('click', closeCheckout);

function closeCheckout() {
  checkoutModal.classList.remove('on');
  if(!document.getElementById('cartDrawer').classList.contains('on') && !document.getElementById('wishlistDrawer').classList.contains('on') && !document.getElementById('quickView').classList.contains('on')) {
    document.getElementById('overlay').classList.remove('on');
    document.body.style.overflow = '';
  }
}

function updateCoStep() {
  coSteps.forEach((s, i) => s.classList.toggle('active', i + 1 === currentCoStep));
  coPanes.forEach((p, i) => p.classList.toggle('active', i + 1 === currentCoStep));
}

document.getElementById('coNextBtn').addEventListener('click', () => {
  currentCoStep = 2; updateCoStep();
});
document.getElementById('coBackBtn').addEventListener('click', () => {
  currentCoStep = 1; updateCoStep();
});

document.getElementById('coPayBtn').addEventListener('click', (e) => {
  const btn = e.target;
  const originalText = btn.innerHTML;
  btn.textContent = 'Processing...';
  setTimeout(() => {
    btn.innerHTML = originalText;
    currentCoStep = 3; updateCoStep();
    cart = []; updateCartUI(); // empty cart on success
  }, 1500);
});

document.getElementById('coDoneBtn').addEventListener('click', closeCheckout);

/* ── PAYMENT METHOD TAB SWITCHER ────────────────────── */
function switchCoPayMethod(tabEl) {
  document.querySelectorAll('.rzp-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.rzp-pane-co').forEach(p => p.classList.remove('active'));
  tabEl.classList.add('active');
  const paneId = tabEl.dataset.pane;
  const pane = document.getElementById(paneId);
  if (pane) pane.classList.add('active');
}

/* ── HERO VIDEO SCROLL TRIGGER ───────────────────────── */
(function () {
  const video = document.getElementById('heroVideo');
  if (!video) return;

  // Attempt autoplay on load
  video.addEventListener('canplay', () => {
    video.play().then(() => video.classList.add('playing')).catch(() => {});
  });

  // IntersectionObserver: play/pause as hero enters/leaves viewport
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        video.play().then(() => video.classList.add('playing')).catch(() => {});
      } else {
        video.pause();
      }
    });
  }, { threshold: 0.3 });

  obs.observe(document.getElementById('hero'));

  // Load the video source only once the page is ready (lazy)
  if (video.readyState === 0) video.load();
})();

