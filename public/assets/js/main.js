const CONFIG = window.STORE_CONFIG || {};

const SITE_DATA = {
  brand: CONFIG.brandName || 'AVINO Vision',
  supportEmail: CONFIG.supportEmail || 'support@avinovision.com',
  supportPhone: CONFIG.supportPhone || '+372 5555 5555',
  whatsappNumber: CONFIG.whatsappNumber || '',
  businessHours: CONFIG.businessHours || 'Mon–Fri, 9am–6pm',
  addressHtml: CONFIG.addressHtml || 'Tallinn, Estonia',
  freeShippingThreshold: Number(CONFIG.freeShippingThreshold ?? 50),
  standardShippingPrice: Number(CONFIG.standardShippingPrice ?? 6.9),
  instagramUrl: CONFIG.instagramUrl || '',
  tiktokUrl: CONFIG.tiktokUrl || '',
  facebookUrl: CONFIG.facebookUrl || '',
  cartCheckoutUrl: CONFIG.cartCheckoutUrl || '',
  productCheckoutUrls: CONFIG.productCheckoutUrls || {},
  stripeCheckout: {
    enabled: Boolean(CONFIG.stripeCheckout?.enabled),
    endpoint: CONFIG.stripeCheckout?.endpoint || '/api/create-checkout-session'
  },
  announcement: [
    { icon: 'truck', text: 'Free Shipping Worldwide on Orders Over €50' },
    { icon: 'sparkles', text: 'Summer Sale: 40% Off All Blue Light Glasses' }
  ],
  benefits: [
    { icon: 'eye', title: 'Blocks Harmful Blue Light', description: 'Advanced lenses filter up to 95% of harmful screen blue light to help protect your eyes during long digital sessions.' },
    { icon: 'headphones', title: 'Reduces Eye Strain & Headaches', description: 'Reduce fatigue, dryness, and screen headaches so work, gaming, and browsing stay comfortable for longer.' },
    { icon: 'moon', title: 'Supports Better Sleep', description: 'By softening harsh evening screen exposure, AVINO helps protect your natural rhythm and improve sleep quality.' },
    { icon: 'feather', title: 'Ultra-Lightweight Frames', description: 'Premium lightweight frames designed for all-day wear, with flexible hinges and a comfortable fit.' }
  ],
  features: [
    { icon: 'briefcase', title: 'Made for work', description: 'Sharp silhouettes, clear lenses, and all-day comfort for people who live in front of screens.' },
    { icon: 'gamepad', title: 'Built for gaming', description: 'Reduced glare and strong blue light filtering for marathon sessions without the tired-eye crash.' },
    { icon: 'monitor', title: 'Clean commercial look', description: 'Premium product photography and a minimal visual system that feels modern, elegant, and sale-ready.' }
  ],
  products: [
    { id: 1, name: 'Classic Transparent Blue Light Glasses', description: 'Our signature transparent frames offer a modern, minimalist look with maximum blue light protection for everyday work and home use.', price: 24.99, comparePrice: 39.99, image: 'lp_fv+c.avif', images: ['lp_fv+c.avif', 'lp_bv.avif', 'lp_fv.avif'], category: 'Classic', rating: 4.8, reviewCount: 324, tags: ['bestseller', 'transparent', 'unisex'], features: ['Blocks 95% of harmful blue light', 'Ultra-lightweight TR90 frames', 'Anti-reflective coating', 'Spring hinges for comfort', 'Includes premium case & cloth'] },
    { id: 2, name: 'Everyday Blue Light Protection Glasses', description: 'Enhanced blue light blocking designed for everyday life, whether you are working, browsing, or relaxing.', price: 29.99, comparePrice: 44.99, image: 'gg_fs.avif', images: ['gg_fs.avif', 'gg_bv.avif', 'gg_mid.avif'], category: 'Everyday', rating: 4.9, reviewCount: 512, tags: ['everyday', 'anti-UV', 'popular'], features: ['Blocks 95% of blue light', 'Block UV light', 'Classic everyday fit', 'Durable flexible frames', 'Includes carrying case'] },
    { id: 3, name: 'Minimal Round Blue Light Glasses', description: 'Vintage-inspired round frames with a softer profile and everyday screen protection.', price: 22.99, comparePrice: 34.99, image: 'pdp_fvs.avif', images: ['pdp_fvs.avif', 'pdp_bv.avif', 'pd1_fv.avif'], category: 'Vintage', rating: 4.7, reviewCount: 189, tags: ['round', 'vintage', 'fashion'], features: ['Classic round design', 'Blocks 95% of blue light', 'Lightweight metal frames', 'Adjustable nose pads', 'Includes protective pouch'] },
    { id: 4, name: 'Black Professional Office Glasses', description: 'Sleek matte-black frames made for clean office style, video calls, and daily productivity.', price: 27.99, comparePrice: 39.99, image: 'og_sv+c.avif', images: ['og_sv+c.avif', 'og_sfv.avif', 'of_sv.avif'], category: 'Professional', rating: 4.8, reviewCount: 267, tags: ['office', 'matte black', 'professional'], features: ['Professional matte black finish', 'Blocks 95% of blue light', 'Comfortable all-day wear', 'Scratch-resistant lenses', 'Includes hard case'] },
    { id: 5, name: 'Modern Champagne Frame Glasses', description: 'Elegant champagne gold frames with premium details for shoppers who want style and function together.', price: 23.99, comparePrice: 34.99, image: 'zz_fv.avif', images: ['zz_fv.avif', 'zz_sf.avif', 'zz_sfv.avif'], category: 'Premium', rating: 4.9, reviewCount: 156, tags: ['elegant', 'premium', 'gold tone'], features: ['Elegant champagne finish', 'Blocks 95% of blue light', 'Premium metal construction', 'Silicone nose pads', 'Includes luxury case'] }
  ],
  testimonials: [
    { name: 'Sarah M.', rating: 5, comment: 'These glasses have completely eliminated my eye strain. I work 8+ hours at a computer and the difference is immediate.', meta: 'Verified buyer' },
    { name: 'James K.', rating: 5, comment: 'As a gamer I was skeptical, but these are game changers. Long sessions feel easier and my eyes don’t dry out like before.', meta: 'Verified buyer' },
    { name: 'Lisa Chen', rating: 5, comment: 'The transparent frames are stylish and lightweight. I get compliments on them all the time and they feel premium.', meta: 'Verified buyer' }
  ],
  faqs: [
    { question: 'What is blue light and why is it harmful?', answer: 'Blue light is a high-energy visible light emitted by digital screens, LED lights, and the sun. Too much exposure from screens—especially at night—can cause eye strain and disturb sleep.' },
    { question: 'Can I wear these glasses all day?', answer: 'Yes. AVINO frames are designed for all-day comfort with lightweight materials and clear lenses that work for office, gaming, and general screen time.' },
    { question: 'Will the lenses change colors on my screen?', answer: 'The lenses are designed to reduce harsh wavelengths with minimal color distortion. Most users adapt very quickly.' },
    { question: 'How long does shipping take?', answer: 'Orders are typically processed in 1–2 business days. Typical delivery windows are 3–5 business days in the US and 5–7 business days in Europe.' }
  ]
};

const ICONS = {"truck": "<svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 17h4\"/><path d=\"M1 5h13v8H1z\"/><path d=\"M14 8h4l4 4v1h-8z\"/><circle cx=\"7\" cy=\"17\" r=\"2\"/><circle cx=\"17\" cy=\"17\" r=\"2\"/></svg>", "shield": "<svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 3l7 3v6c0 5-3.5 8-7 9-3.5-1-7-4-7-9V6l7-3z\"/></svg>", "rotate": "<svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 2v6h6\"/><path d=\"M3 8a9 9 0 1 0 3-4\"/></svg>", "eye": "<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/></svg>", "headphones": "<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 13a8 8 0 0 1 16 0\"/><rect x=\"3\" y=\"13\" width=\"4\" height=\"7\" rx=\"2\"/><rect x=\"17\" y=\"13\" width=\"4\" height=\"7\" rx=\"2\"/></svg>", "moon": "<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z\"/></svg>", "feather": "<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 3c-7 1-12 6-13 13\"/><path d=\"M6 16l-2 5 5-2\"/><path d=\"M14 10l4 4\"/></svg>", "briefcase": "<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"7\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/></svg>", "gamepad": "<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"9\" width=\"18\" height=\"8\" rx=\"4\"/><path d=\"M8 13H6\"/><path d=\"M7 12v2\"/><path d=\"M16 12h.01\"/><path d=\"M18 14h.01\"/></svg>", "monitor": "<svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M8 20h8\"/><path d=\"M12 16v4\"/></svg>", "sparkles": "<svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z\"/><path d=\"M5 3v4\"/><path d=\"M3 5h4\"/><path d=\"M19 17v4\"/><path d=\"M17 19h4\"/></svg>", "mail": "<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"m4 7 8 6 8-6\"/></svg>", "clock": "<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/></svg>", "map": "<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 21s6-5.5 6-11a6 6 0 1 0-12 0c0 5.5 6 11 6 11z\"/><circle cx=\"12\" cy=\"10\" r=\"2.5\"/></svg>", "check": "<svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 6 9 17l-5-5\"/></svg>", "bag": "<svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 7V6a6 6 0 0 1 12 0v1\"/><path d=\"M4 7h16l-1 13H5z\"/></svg>", "menu": "<svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"><path d=\"M3 6h18\"/><path d=\"M3 12h18\"/><path d=\"M3 18h18\"/></svg>", "x": "<svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"><path d=\"M6 6l12 12\"/><path d=\"M18 6l-12 12\"/></svg>", "minus": "<svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M5 12h14\"/></svg>", "plus": "<svg viewBox=\"0 0 24 24\" width=\"18\" height=\"18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M12 5v14\"/><path d=\"M5 12h14\"/></svg>"};

const CART_KEY = 'avino_cart';
const CART_BACKUP_KEY = 'avino_cart_backup';

function readCartFrom(source) {
  try {
    const raw = source?.getItem?.(CART_KEY) ?? source?.getItem?.(CART_BACKUP_KEY) ?? '[]';
    const parsed = JSON.parse(raw || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readCart() {
  const primary = readCartFrom(window.localStorage);
  if (primary.length) return primary;
  const backup = readCartFrom(window.sessionStorage);
  if (backup.length) {
    try { window.localStorage.setItem(CART_KEY, JSON.stringify(backup)); } catch {}
    return backup;
  }
  return [];
}

const state = {
  cart: readCart(),
  announcementIndex: 0
};

function syncCartFromStorage() {
  state.cart = readCart();
  return state.cart;
}
function persistCart() {
  try { window.localStorage.setItem(CART_KEY, JSON.stringify(state.cart)); } catch {}
  try { window.sessionStorage.setItem(CART_BACKUP_KEY, JSON.stringify(state.cart)); } catch {}
}
function saveCart() { persistCart(); updateCartCount(); }
function prepareCheckout() { syncCartFromStorage(); persistCart(); }
function getProduct(productId) { return SITE_DATA.products.find(p => String(p.id) === String(productId)); }
function cartCount() { return state.cart.reduce((sum, item) => sum + Number(item.quantity || 0), 0); }
function cartSubtotal() { return state.cart.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 0), 0); }
function money(value) { return `€${Number(value || 0).toFixed(2)}`; }
function shippingAmount() { const subtotal = cartSubtotal(); return subtotal >= SITE_DATA.freeShippingThreshold || subtotal === 0 ? 0 : SITE_DATA.standardShippingPrice; }

function addToCart(productId, quantity = 1) {
  const product = getProduct(productId);
  if (!product) return;
  syncCartFromStorage();
  const existing = state.cart.find(item => String(item.id) === String(product.id));
  if (existing) existing.quantity += quantity;
  else state.cart.push({ id: product.id, name: product.name, image: product.image, price: product.price, quantity });
  saveCart();
  renderCartDrawer();
  openCart();
}

function updateCart(productId, quantity) {
  syncCartFromStorage();
  const item = state.cart.find(entry => String(entry.id) === String(productId));
  if (!item) return;
  if (quantity <= 0) state.cart = state.cart.filter(entry => String(entry.id) !== String(productId));
  else item.quantity = quantity;
  saveCart();
  renderCartDrawer();
  refreshCheckoutSummary();
}

function updateCartCount() {
  document.querySelectorAll('[data-cart-count]').forEach(el => {
    const count = cartCount();
    el.textContent = count;
    el.classList.toggle('hidden', count === 0);
  });
}

function renderAnnouncement() {
  const mount = document.getElementById('announcement-bar');
  if (!mount) return;
  const current = SITE_DATA.announcement[state.announcementIndex];
  mount.className = 'announcement-bar';
  mount.innerHTML = `<div class="container announcement-inner"><span style="color:#3b6eff">${ICONS[current.icon] || ''}</span><span>${current.text}</span><button class="announcement-close" type="button" aria-label="Close announcement">${ICONS.x}</button></div>`;
  mount.querySelector('.announcement-close')?.addEventListener('click', () => mount.remove());
}

function navLinks() {
  return [
    { href: 'index.html', label: 'Home' },
    { href: 'shop.html', label: 'Shop' },
    { href: 'about.html', label: 'About' },
    { href: 'contact.html', label: 'Support' },
    { href: 'faq.html', label: 'FAQ' }
  ];
}

function isActiveHref(href) {
  const page = location.pathname.split('/').pop() || 'index.html';
  return href === page;
}

function renderHeader() {
  const mount = document.getElementById('site-header');
  if (!mount) return;
  mount.className = 'site-header';
  mount.innerHTML = `
    <div class="container inner">
      <a class="logo" href="index.html">${SITE_DATA.brand}</a>
      <nav class="main-nav" id="main-nav">${navLinks().map(link => `<a href="${link.href}" class="${isActiveHref(link.href) ? 'active' : ''}">${link.label}</a>`).join('')}</nav>
      <div class="header-actions">
        <button type="button" class="icon-btn" aria-label="Open cart" data-open-cart>${ICONS.bag}<span class="cart-count hidden" data-cart-count>0</span></button>
        <button type="button" class="icon-btn menu-toggle hide-desktop" aria-label="Open menu" data-open-menu>${ICONS.menu}</button>
      </div>
    </div>`;
  const nav = mount.querySelector('#main-nav');
  mount.querySelector('[data-open-menu]')?.addEventListener('click', () => nav?.classList.toggle('open'));
  mount.querySelector('[data-open-cart]')?.addEventListener('click', openCart);
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));
  window.addEventListener('scroll', () => mount.classList.toggle('scrolled', window.scrollY > 24), { passive: true });
  updateCartCount();
}

function socialLink(url, label) {
  if (!url) return '';
  return `<a href="${url}" target="_blank" rel="noreferrer" aria-label="${label}">${label.slice(0,2).toUpperCase()}</a>`;
}

function renderFooter() {
  const mount = document.getElementById('site-footer');
  if (!mount) return;
  const year = new Date().getFullYear();
  mount.className = 'site-footer';
  mount.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="logo" style="font-size:1.35rem">${SITE_DATA.brand}</div>
          <p>Premium blue-light blocking glasses designed for the digital age. Protect your eyes, improve your sleep, and keep a modern commercial look.</p>
          <div class="socials">${socialLink(SITE_DATA.instagramUrl, 'Instagram')}${socialLink(SITE_DATA.tiktokUrl, 'TikTok')}${socialLink(SITE_DATA.facebookUrl, 'Facebook')}</div>
        </div>
        <div class="footer-links"><h4>Shop</h4><ul><li><a href="shop.html">All Glasses</a></li><li><a href="product.html?id=1">Classic Collection</a></li><li><a href="product.html?id=2">Gaming Series</a></li><li><a href="product.html?id=4">Professional</a></li></ul></div>
        <div class="footer-links"><h4>Company</h4><ul><li><a href="about.html">About Us</a></li><li><a href="contact.html">Contact</a></li><li><a href="faq.html">FAQ</a></li></ul></div>
        <div class="footer-links"><h4>Support</h4><ul><li><a href="shipping.html">Shipping</a></li><li><a href="refund.html">Returns</a></li><li><a href="contact.html">Track Order</a></li></ul></div>
        <div class="footer-links"><h4>Legal</h4><ul><li><a href="privacy.html">Privacy Policy</a></li><li><a href="privacy.html#terms">Terms of Service</a></li><li><a href="privacy.html#cookies">Cookie Policy</a></li></ul></div>
      </div>
      <div class="footer-bottom"><span>© ${year} ${SITE_DATA.brand}. All rights reserved.</span><span>${SITE_DATA.supportEmail}</span></div>
    </div>`;
}

function renderCartDrawer() {
  const mount = document.getElementById('cart-drawer');
  if (!mount) return;
  syncCartFromStorage();
  mount.innerHTML = `
    <div class="drawer-overlay" data-close-cart></div>
    <aside class="drawer" aria-label="Shopping cart">
      <div class="drawer-head" style="display:flex;justify-content:space-between;align-items:center;gap:12px;"><strong>Your cart</strong><button type="button" class="icon-btn" data-close-cart>${ICONS.x}</button></div>
      <div class="drawer-body">
        ${state.cart.length ? state.cart.map(item => `<div class="drawer-item"><img src="assets/img/${item.image}" alt="${item.name}"><div><div style="font-weight:600; line-height:1.35;">${item.name}</div><div class="small">${money(item.price)}</div><div class="qty-row" style="margin:10px 0 0;"><div class="qty-control"><button type="button" data-qty-minus="${item.id}">${ICONS.minus}</button><span>${item.quantity}</span><button type="button" data-qty-plus="${item.id}">${ICONS.plus}</button></div></div></div><button type="button" class="icon-btn" data-remove-item="${item.id}">${ICONS.x}</button></div>`).join('') : `<div class="drawer-empty">Your cart is empty for now.</div>`}
      </div>
      <div class="drawer-foot"><div class="summary-line"><span>Subtotal</span><strong>${money(cartSubtotal())}</strong></div><div class="inline-actions mt-2"><a href="checkout.html" class="btn btn-primary btn-block" data-go-checkout>Go to checkout</a></div></div>
    </aside>`;

  mount.querySelectorAll('[data-close-cart]').forEach(el => el.addEventListener('click', closeCart));
  mount.querySelectorAll('[data-qty-minus]').forEach(btn => btn.addEventListener('click', () => {
    const item = state.cart.find(entry => String(entry.id) === btn.getAttribute('data-qty-minus'));
    if (item) updateCart(item.id, item.quantity - 1);
  }));
  mount.querySelectorAll('[data-qty-plus]').forEach(btn => btn.addEventListener('click', () => {
    const item = state.cart.find(entry => String(entry.id) === btn.getAttribute('data-qty-plus'));
    if (item) updateCart(item.id, item.quantity + 1);
  }));
  mount.querySelectorAll('[data-remove-item]').forEach(btn => btn.addEventListener('click', () => updateCart(btn.getAttribute('data-remove-item'), 0)));
  mount.querySelector('[data-go-checkout]')?.addEventListener('click', () => prepareCheckout());
}

function openCart() { document.querySelector('.drawer')?.classList.add('open'); document.querySelector('.drawer-overlay')?.classList.add('open'); document.body.classList.add('no-scroll'); }
function closeCart() { document.querySelector('.drawer')?.classList.remove('open'); document.querySelector('.drawer-overlay')?.classList.remove('open'); document.body.classList.remove('no-scroll'); }

function productCard(product) {
  return `<article class="card product-card"><a class="product-image" href="product.html?id=${product.id}"><img src="assets/img/${product.image}" alt="${product.name}"></a><div class="product-content"><div class="product-topline"><span class="product-category">${product.category}</span><span class="rating">★ ${product.rating} (${product.reviewCount})</span></div><h3 class="product-title"><a href="product.html?id=${product.id}">${product.name}</a></h3><p class="product-desc">${product.description}</p><div class="tags">${product.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}</div><div class="price-row"><span class="price">${money(product.price)}</span><span class="compare-price">${money(product.comparePrice)}</span></div><div class="inline-actions"><a class="btn btn-outline" href="product.html?id=${product.id}">View details</a><button class="btn btn-primary" type="button" data-add-cart="${product.id}">Add to cart</button></div></div></article>`;
}

function bindAddToCart(mount) { mount?.querySelectorAll('[data-add-cart]').forEach(btn => btn.addEventListener('click', () => addToCart(btn.getAttribute('data-add-cart')))); }
function renderProducts(selector, amount = SITE_DATA.products.length) { const mount = document.querySelector(selector); if (!mount) return; mount.innerHTML = SITE_DATA.products.slice(0, amount).map(productCard).join(''); bindAddToCart(mount); }
function renderBenefits() { const mount = document.getElementById('benefits-grid'); if (!mount) return; mount.innerHTML = SITE_DATA.benefits.map(item => `<article class="card icon-card"><div class="icon-wrap">${ICONS[item.icon] || ''}</div><h3>${item.title}</h3><p>${item.description}</p></article>`).join(''); }
function renderFeatures() { const mount = document.getElementById('features-grid'); if (!mount) return; mount.innerHTML = SITE_DATA.features.map(item => `<article class="card icon-card"><div class="icon-wrap">${ICONS[item.icon] || ''}</div><h3>${item.title}</h3><p>${item.description}</p></article>`).join(''); }
function renderTestimonials() { const mount = document.getElementById('testimonials-grid'); if (!mount) return; mount.innerHTML = SITE_DATA.testimonials.map(item => `<article class="card testimonial"><div class="testimonial-head"><strong>${item.name}</strong><span class="stars">${'★'.repeat(item.rating)}</span></div><p class="quote">“${item.comment}”</p><div class="author">${item.meta}</div></article>`).join(''); }
function renderFaqs(selector = '#faq-list', limit = SITE_DATA.faqs.length) {
  const mount = document.querySelector(selector);
  if (!mount) return;
  mount.innerHTML = SITE_DATA.faqs.slice(0, limit).map(item => `<article class="card faq-item"><button type="button" class="faq-btn" aria-expanded="false"><span>${item.question}</span><span>+</span></button><div class="faq-answer"><p class="mb-0">${item.answer}</p></div></article>`).join('');
  mount.querySelectorAll('.faq-item').forEach(item => item.querySelector('.faq-btn').addEventListener('click', () => { item.classList.toggle('open'); item.querySelector('.faq-btn span:last-child').textContent = item.classList.contains('open') ? '−' : '+'; }));
}

function populateContactInfo() {
  document.querySelectorAll('[data-support-email]').forEach(el => { if (el.tagName === 'A') { el.href = `mailto:${SITE_DATA.supportEmail}`; el.textContent = SITE_DATA.supportEmail; } else { el.textContent = SITE_DATA.supportEmail; } });
  document.querySelectorAll('[data-support-phone]').forEach(el => el.textContent = SITE_DATA.supportPhone);
  document.querySelectorAll('[data-business-hours]').forEach(el => el.textContent = SITE_DATA.businessHours);
  document.querySelectorAll('[data-address-html]').forEach(el => el.innerHTML = SITE_DATA.addressHtml);
}

function openMail(to, subject, body) { window.location.href = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`; }
function openWhatsapp(message) { if (!SITE_DATA.whatsappNumber) return false; window.open(`https://wa.me/${SITE_DATA.whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank'); return true; }

async function startStripeCheckout(customer) {
  syncCartFromStorage();
  if (!SITE_DATA.stripeCheckout.enabled) return false;

  const response = await fetch(SITE_DATA.stripeCheckout.endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      cart: state.cart.map(item => ({ id: item.id, quantity: Number(item.quantity || 1) })),
      customer
    })
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok || !data.url) {
    throw new Error(data.error || 'Stripe Checkout session creation failed.');
  }

  window.location.href = data.url;
  return true;
}

function setCheckoutSubmitting(isSubmitting) {
  const button = document.getElementById('checkout-submit-btn');
  if (!button) return;
  button.disabled = isSubmitting;
  button.textContent = isSubmitting ? 'Redirecting…' : (SITE_DATA.stripeCheckout.enabled ? 'Continue to secure payment' : 'Send order request');
}

function buildOrderSummary(customer) {
  syncCartFromStorage();
  const lines = state.cart.map(item => `- ${item.name} x ${item.quantity} = ${money(Number(item.price) * Number(item.quantity))}`);
  const subtotal = cartSubtotal();
  const shipping = shippingAmount();
  const total = subtotal + shipping;
  return ['New order request', '', `Customer: ${customer.firstName || ''} ${customer.lastName || ''}`.trim(), `Email: ${customer.email || ''}`, `Phone: ${customer.phone || ''}`, `Address: ${customer.address || ''}`, `City: ${customer.city || ''}`, `Postal code: ${customer.postalCode || ''}`, `Country: ${customer.country || ''}`, '', 'Items:', ...lines, '', `Subtotal: ${money(subtotal)}`, `Shipping: ${shipping === 0 ? 'Free' : money(shipping)}`, `Total: ${money(total)}`].join('\n');
}

function refreshCheckoutSummary() {
  syncCartFromStorage();
  const itemsMount = document.getElementById('checkout-items');
  const emptyState = document.getElementById('checkout-empty');
  const subtotalEl = document.getElementById('checkout-subtotal');
  const shippingEl = document.getElementById('checkout-shipping');
  const totalEl = document.getElementById('checkout-total');
  if (!itemsMount) return;

  persistCart();

  const subtotal = cartSubtotal();
  const shipping = shippingAmount();
  const total = subtotal + shipping;

  if (!state.cart.length) {
    itemsMount.innerHTML = '<p class="small">No items in cart yet.</p>';
  } else {
    itemsMount.innerHTML = state.cart.map(item => `<div class="summary-line"><span>${item.name} × ${item.quantity}</span><strong>${money(Number(item.price) * Number(item.quantity))}</strong></div>`).join('');
  }

  if (emptyState) emptyState.classList.toggle('hidden', state.cart.length > 0);
  if (subtotalEl) subtotalEl.textContent = money(subtotal);
  if (shippingEl) shippingEl.textContent = shipping === 0 ? 'Free' : money(shipping);
  if (totalEl) totalEl.textContent = money(total);
}

function handleCheckoutForm() {
  const form = document.getElementById('checkout-form');
  if (!form) return;
  prepareCheckout();
  refreshCheckoutSummary();
  setCheckoutSubmitting(false);

  form.addEventListener('submit', async event => {
    event.preventDefault();
    prepareCheckout();
    if (!state.cart.length) {
      alert('Your cart is empty. Please add a product before checkout.');
      return;
    }

    const formData = new FormData(form);
    const customer = {
      email: String(formData.get('email') || '').trim(),
      phone: String(formData.get('phone') || '').trim(),
      firstName: String(formData.get('first_name') || '').trim(),
      lastName: String(formData.get('last_name') || '').trim(),
      address: String(formData.get('address') || '').trim(),
      city: String(formData.get('city') || '').trim(),
      postalCode: String(formData.get('postal_code') || '').trim(),
      country: String(formData.get('country') || '').trim()
    };

    document.getElementById('checkout-success')?.classList.remove('hidden');

    if (SITE_DATA.stripeCheckout.enabled) {
      try {
        setCheckoutSubmitting(true);
        await startStripeCheckout(customer);
        return;
      } catch (error) {
        setCheckoutSubmitting(false);
        alert(error?.message || 'Stripe Checkout could not be started.');
      }
    }

    const summary = buildOrderSummary(customer);
    if (SITE_DATA.cartCheckoutUrl) {
      localStorage.setItem('avino_last_order_request', summary);
      window.location.href = SITE_DATA.cartCheckoutUrl;
      return;
    }

    const subject = `${SITE_DATA.brand} order request — ${customer.firstName || 'Customer'} ${customer.lastName || ''}`.trim();
    if (!openWhatsapp(summary)) openMail(SITE_DATA.supportEmail, subject, summary);
  });
}

function handleContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const formData = new FormData(form);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const subject = String(formData.get('subject') || '').trim();
    const orderNumber = String(formData.get('order_number') || '').trim();
    const message = String(formData.get('message') || '').trim();
    const body = [`Name: ${name}`, `Email: ${email}`, orderNumber ? `Order number: ${orderNumber}` : '', '', message].filter(Boolean).join('\n');
    document.getElementById('contact-success')?.classList.remove('hidden');
    openMail(SITE_DATA.supportEmail, `${SITE_DATA.brand} contact — ${subject || 'New message'}`, body);
  });
}

function renderPageContent() {
  renderBenefits();
  renderFeatures();
  renderTestimonials();
  if (document.querySelector('#faq-list')) renderFaqs('#faq-list', document.body.classList.contains('page-faq') ? SITE_DATA.faqs.length : 4);
  const isShopPage = document.body.classList.contains('shop-page') || Boolean(document.querySelector('.shop-page')) || location.pathname.endsWith('shop.html');
  renderProducts('#products-grid', isShopPage ? SITE_DATA.products.length : 5);
  populateContactInfo();
  handleContactForm();
  handleCheckoutForm();
  refreshCheckoutSummary();
}

function init() {
  syncCartFromStorage();
  renderAnnouncement();
  renderHeader();
  renderFooter();
  renderCartDrawer();
  renderPageContent();

  window.addEventListener('pageshow', () => {
    syncCartFromStorage();
    updateCartCount();
    renderCartDrawer();
    refreshCheckoutSummary();
  });

  window.addEventListener('storage', () => {
    syncCartFromStorage();
    updateCartCount();
    renderCartDrawer();
    refreshCheckoutSummary();
  });
}

document.addEventListener('DOMContentLoaded', init);
