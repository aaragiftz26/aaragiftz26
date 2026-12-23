/* ===== Aara Giftz – Store logic ===== */
(() => {
  'use strict';

  /* ---------- CONFIG (edit here) ---------- */
  const CFG = {
    brand: 'Aara Giftz',
    whatsapp: '919488837140',      // official office number for receiving orders
    shipFee: 60,                   // delivery charge
    freeShipAbove: 999,            // free delivery above this subtotal
    coupons: {
      AARA10: { type: 'percent', value: 10, min: 0, cap: 300, text: '10% off (max ₹300)' },
      WELCOME50: { type: 'flat', value: 50, min: 499, text: '₹50 off' },
      FESTIVE15: { type: 'percent', value: 15, min: 1500, cap: 600, text: '15% off (max ₹600)' }
    },
    emailjs: {
      serviceId: 'service_fqaxzlk',
      templateId: 'template_5bdjpxr',
      publicKey: 'bLpydS5ToJjUn9jZv'
    }
  };

  /* ---------- PRODUCTS (from Aara Giftz catalog) ----------
     Images are loaded locally from media/products/ */
  const pImgs = id => id === 1
    ? ['media/products/p1_a.png', 'media/products/p1_b.png']
    : [`media/products/p${id}_1.png`, `media/products/p${id}_2.png`];
  const P = (id, name, cat, price, mrp, _k1, _k2, size = 'Standard', desc = '', badge = '', variants = null) => ({
    id, name, cat, price, mrp, size, desc, badge, variants,
    imgs: pImgs(id)
  });
  const V = (label, price, mrp, size) => ({ label, price, mrp, size });

  const DEFAULT_PRODUCTS = [
    // --- Pipe Cleaners: Flowers & Bouquets (Page 4) ---
    P(1, 'Pipe Cleaner Single Tulip', 'Pipe Cleaners', 49, 79, 'tulip,flower', 'pink,tulip', 'Single Stem (30 cm)', 'Handcrafted fuzzy pipe cleaner tulip stem. Available as a single stem or wrapped mini bouquet.', 'Popular', [
      V('Without Bouquet', 49, 79, 'Single Stem (30 cm)'),
      V('With Bouquet Wrap', 89, 129, 'Single Stem Bouquet')
    ]),
    P(2, 'Big Bouquet Tulip Flower', 'Pipe Cleaners', 399, 499, 'tulip,bouquet', 'flower,bouquet', 'Large (7–9 Stems)', 'Lush handmade pipe cleaner tulip bouquet wrapped in premium Korean-style paper and ribbon.', 'Bestseller'),
    P(3, 'Pipe Cleaner Rose', 'Pipe Cleaners', 79, 119, 'red,rose', 'rose,flower', 'Single Stem (30 cm)', 'Everlasting handcrafted pipe cleaner rose that never wilts.', '', [
      V('Without Bouquet', 79, 119, 'Single Stem (30 cm)'),
      V('With Bouquet Wrap', 99, 149, 'Single Rose Bouquet')
    ]),
    P(4, 'Pipe Cleaner Sunflower', 'Pipe Cleaners', 129, 179, 'sunflower', 'sunflower,gift', 'Single Stem (32 cm)', 'Bright handcrafted pipe cleaner sunflower with layered petals and leaf stem.', '', [
      V('Without Bouquet', 129, 179, 'Single Stem (32 cm)'),
      V('With Bouquet Wrap', 199, 269, 'Wrapped Bouquet')
    ]),
    P(5, 'Pipe Cleaner Sunflower Pot', 'Pipe Cleaners', 199, 279, 'sunflower,pot', 'potted,flower', 'Mini Pot (18 cm)', 'Cute desk-friendly potted pipe cleaner sunflower for study tables and gifting.'),
    P(6, 'Mixed Mini Flower Bouquet', 'Pipe Cleaners', 249, 349, 'mini,bouquet', 'pastel,flowers', 'Mini (5 Stems)', 'Charming pastel mix of handcrafted pipe cleaner blooms in gift wrap.'),
    P(7, 'Mixed Flower Large Bouquet', 'Pipe Cleaners', 599, 799, 'flower,bouquet', 'floral,wrap', 'Large (12+ Stems)', 'Grand assorted pipe cleaner floral bouquet with filler leaves and satin bow.', 'Bestseller'),
    P(8, 'Pipe Cleaner Teddy', 'Pipe Cleaners', 149, 199, 'teddy,bear', 'cute,plush', 'Mini (12 cm)', 'Adorable handmade fuzzy pipe cleaner teddy bear keepsake.'),
    P(9, 'Pipe Cleaner Butterfly', 'Pipe Cleaners', 49, 79, 'butterfly,craft', 'butterfly,pink', 'Mini (8 cm)', 'Delicate handcrafted pipe cleaner butterfly topper for bouquets or decor.'),
    P(10, 'Pipe Cleaner Bunny', 'Pipe Cleaners', 99, 139, 'bunny,craft', 'rabbit,cute', 'Mini (10 cm)', 'Sweet handmade pipe cleaner bunny charm/figurine.'),
    P(11, 'Pipe Cleaner Cute Cats', 'Pipe Cleaners', 149, 199, 'cat,craft', 'kitten,cute', 'Mini (11 cm)', 'Playful handcrafted pipe cleaner kitty figurine for cat lovers.'),
    P(12, 'Pipe Cleaner Flower Ring', 'Pipe Cleaners', 49, 79, 'flower,ring', 'floral,ring', 'Adjustable', 'Cute wearable handcrafted pipe cleaner flower ring.'),

    // --- Frames, Polaroids & Hampers (Page 2) ---
    P(13, 'Polaroids (Set of 8)', 'Frames & Polaroids', 149, 199, 'polaroid,photos', 'photo,prints', '8 Prints (3×4 in)', '8 glossy custom photo polaroids with your favourite memories and optional captions.', 'Popular'),
    P(14, 'Mini Photo Frame', 'Frames & Polaroids', 99, 149, 'mini,frame', 'photo,frame', '4×4 in', 'Compact tabletop photo frame customised with your photo.'),
    P(15, 'A4 Photo Frame', 'Frames & Polaroids', 299, 399, 'photo,frame', 'wall,frame', 'A4 (21×30 cm)', 'Classic A4 personalised photo frame for wall or desk display.'),
    P(16, 'Gift Hamper', 'Hampers', 199, 299, 'gift,hamper', 'gift,box', 'Mini to Luxury', 'Curated Aara Giftz hamper packed with goodies, ribbon, and a custom message card.', 'Bestseller', [
      V('Mini Hamper', 199, 299, 'Mini Box'),
      V('Classic Hamper', 499, 649, 'Medium Box'),
      V('Premium Hamper', 999, 1299, 'Large Box'),
      V('Luxury Hamper', 1999, 2499, 'Grand Box')
    ]),
    P(17, 'Mixed Accessories Hamper', 'Hampers', 499, 649, 'accessories,gift', 'hair,clips', 'Medium Box', 'Curated box of trendy hair clips, scrunchies, keychains, and cute accessories.'),

    // --- Curated & Custom Bouquets (Page 1 & 3) ---
    P(18, 'Mini Bouquet', 'Bouquets', 199, 279, 'mini,bouquet', 'gift,bouquet', 'Mini (25 cm)', 'Petite gift bouquet ideal for quick surprises and return gifts.'),
    P(19, 'Regular Bouquet', 'Bouquets', 399, 499, 'gift,bouquet', 'flower,wrap', 'Regular (35 cm)', 'Balanced signature bouquet with layered wrapping and satin ribbon.'),
    P(20, 'Premium Bouquet', 'Bouquets', 699, 899, 'luxury,bouquet', 'rose,bouquet', 'Premium (45 cm)', 'Full-bodied premium bouquet crafted for birthdays and anniversaries.', 'Popular'),
    P(21, 'Luxury Bouquet', 'Bouquets', 999, 1299, 'luxury,flowers', 'roses,gift', 'Luxury (55 cm)', 'Statement luxury bouquet with rich floral & keepsake styling.'),
    P(22, 'Customized Bouquet', 'Bouquets', 1299, 1599, 'custom,bouquet', 'gift,hamper', 'Custom (55+ cm)', 'Fully tailored bouquet designed around your theme, colours, and add-ons.'),
    P(23, 'Snacks Bouquet', 'Bouquets', 399, 499, 'snacks,gift', 'chocolate,snacks', 'Regular / Large', 'Fun bouquet packed with favourite crispy snacks and treats.', '', [
      V('Regular', 399, 499, 'Regular (6–8 items)'),
      V('Medium', 599, 749, 'Medium (10–12 items)'),
      V('Large', 799, 999, 'Large (15+ items)')
    ]),
    P(24, 'Kinder Joy Bouquet', 'Bouquets', 399, 499, 'candy,gift', 'chocolate,gift', 'Regular / Large', 'Playful Kinder Joy bouquet loved by kids and sweet-tooths alike.', 'New', [
      V('Regular (4 pcs)', 399, 499, 'Regular'),
      V('Large (8+ pcs)', 799, 999, 'Large')
    ]),
    P(25, 'Chocolate + Rose Bouquet', 'Bouquets', 599, 749, 'chocolate,rose', 'roses,chocolate', 'Medium / Large', 'Romantic pairing of rich chocolates and everlasting roses.', 'Bestseller', [
      V('Medium', 599, 749, 'Medium'),
      V('Large', 999, 1249, 'Large')
    ]),
    P(26, 'Mini Teddy Bouquet', 'Bouquets', 499, 649, 'teddy,bouquet', 'teddy,roses', 'Medium / Large', 'Cute mini teddy nestled in floral wrapping with ribbon.', '', [
      V('Medium', 499, 649, 'Medium'),
      V('Large', 799, 999, 'Large')
    ]),
    P(27, 'Money Bouquet', 'Bouquets', 499, 649, 'gift,bouquet', 'ribbon,gift', 'Making Charge + Cash', 'Elegant folded currency bouquet (₹499 making charge + your chosen cash value confirmed on WhatsApp).'),
    P(28, 'Makeup Bouquet', 'Bouquets', 599, 749, 'makeup,gift', 'cosmetics,gift', 'Regular / Luxury', 'Glamorous bouquet curated with beauty & makeup essentials.', '', [
      V('Regular', 599, 749, 'Regular'),
      V('Premium', 999, 1249, 'Premium'),
      V('Luxury', 1499, 1899, 'Luxury')
    ]),
    P(29, 'Skincare Bouquet', 'Bouquets', 599, 749, 'skincare,gift', 'spa,gift', 'Regular / Luxury', 'Pampering self-care bouquet with sheet masks, lip balm, and skincare treats.', '', [
      V('Regular', 599, 749, 'Regular'),
      V('Premium', 999, 1249, 'Premium'),
      V('Luxury', 1499, 1899, 'Luxury')
    ]),
    P(30, 'Accessories Bouquet', 'Bouquets', 299, 399, 'hair,accessories', 'jewelry,gift', 'Mini / Large', 'Trendy bouquet filled with clips, scrunchies, and everyday accessories.', '', [
      V('Mini', 299, 399, 'Mini'),
      V('Large', 699, 899, 'Large')
    ]),
    P(31, 'Memory Photo Bouquet', 'Bouquets', 399, 499, 'photo,gift', 'polaroid,gift', 'Regular / Large', 'Heartfelt bouquet featuring your printed memories and fairy-style wrap.', '', [
      V('Regular', 399, 499, 'Regular'),
      V('Large', 799, 999, 'Large')
    ]),
    P(32, 'Special Combo Gift Bouquet', 'Bouquets', 699, 899, 'combo,gift', 'gift,bouquet', 'Combo Size', 'All-in-one combo bouquet blending chocolates, flowers, and a cute keepsake.'),
    P(33, 'Korean Rose Bouquet', 'Bouquets', 399, 499, 'rose,bouquet', 'korean,flowers', 'Regular / Large', 'Aesthetic Korean-style matte-wrapped rose bouquet.', 'Popular', [
      V('Regular', 399, 499, 'Regular'),
      V('Large', 799, 999, 'Large')
    ]),
    P(34, 'Sunflower Bouquet', 'Bouquets', 599, 749, 'sunflower,bouquet', 'sunflower,wrap', 'Standard (40 cm)', 'Cheerful golden sunflower bouquet wrapped in warm neutral paper.'),

    // --- Chocolate Bouquets (Page 3) ---
    P(35, 'Ferrero Rocher Bouquet', 'Chocolate Bouquets', 499, 649, 'chocolate,gold', 'truffle,gift', 'Regular / Grand', 'Luxurious Ferrero Rocher chocolate bouquet with golden accents.', 'Bestseller', [
      V('Regular', 499, 649, 'Regular'),
      V('Grand', 999, 1299, 'Grand')
    ]),
    P(36, 'Dairy Milk Bouquet', 'Chocolate Bouquets', 299, 399, 'chocolate,bar', 'milk,chocolate', 'Mini / Large', 'Classic Cadbury Dairy Milk bouquet wrapped with purple & gold ribbon.', '', [
      V('Mini', 299, 399, 'Mini'),
      V('Large', 699, 899, 'Large')
    ]),
    P(37, 'KitKat Bouquet', 'Chocolate Bouquets', 299, 399, 'chocolate,wafer', 'candy,bar', 'Mini / Large', 'Crispy KitKat chocolate bouquet for break-time smiles.', '', [
      V('Mini', 299, 399, 'Mini'),
      V('Large', 599, 749, 'Large')
    ]),

    // --- Accessories & Decor (Page 3) ---
    P(38, 'Cute Hair Clips', 'Accessories & Decor', 49, 79, 'hair,clip', 'hair,accessories', 'Set / Single', 'Aesthetic pastel & pearl hair clips for everyday styling.'),
    P(39, 'Key Chains', 'Accessories & Decor', 49, 79, 'keychain', 'keyring,gift', 'Standard', 'Cute bag & key charm keychains for gifting and return favours.'),
    P(40, 'Photo Frame Decoration', 'Accessories & Decor', 149, 199, 'photo,frame', 'decor,frame', 'Mini / A4', 'Custom decorated photo frame with floral & pearl embellishments.', '', [
      V('Standard', 149, 199, '5×7 in'),
      V('Deluxe', 299, 399, 'A4 Size')
    ]),
    P(41, 'Mini Plant Pot', 'Accessories & Decor', 199, 269, 'mini,plant', 'succulent,pot', 'Mini (10 cm)', 'Adorable mini decorative plant pot for desks and shelves.'),
    P(42, 'Mini Mushrooms', 'Accessories & Decor', 199, 269, 'mushroom,decor', 'craft,decor', 'Mini Set', 'Whimsical handcrafted mini mushroom decor pieces.'),
    P(43, 'Letter Keychains', 'Accessories & Decor', 59, 89, 'resin,keychain', 'alphabet,charm', 'Custom Initial', 'Personalised initial letter keychain in glossy finish.'),
    P(44, 'Wall Decors', 'Accessories & Decor', 250, 329, 'wall,decor', 'room,decor', 'Medium', 'Handcrafted aesthetic wall hanging decor for bedrooms and gift corners.'),
    P(45, 'Hair Band Clips', 'Accessories & Decor', 149, 199, 'hairband', 'headband,cute', 'Standard', 'Stylish hair band and clip combo set.'),
    P(46, 'Phone Charms', 'Accessories & Decor', 79, 119, 'phone,charm', 'beaded,charm', 'Standard', 'Trendy beaded aesthetic phone strap charm.'),
    P(47, 'Mini Baskets', 'Accessories & Decor', 199, 269, 'mini,basket', 'woven,basket', 'Mini (14 cm)', 'Cute woven mini gift basket for hampers and desk storage.')
  ];
  let PRODUCTS = [...DEFAULT_PRODUCTS];

  /* ---------- Helpers ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const money = n => '₹' + Math.round(n).toLocaleString('en-IN');
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } };
  const byId = id => PRODUCTS.find(p => p.id === id);
  const parseKey = key => {
    const [idStr, vStr] = String(key).split(':');
    const p = byId(+idStr);
    if (!p) return null;
    const vi = vStr !== undefined ? +vStr : -1;
    const v = p.variants && vi >= 0 ? p.variants[vi] : null;
    return {
      key: v ? `${p.id}:${vi}` : String(p.id),
      p,
      variant: v ? v.label : '',
      size: v ? v.size : p.size,
      price: v ? v.price : p.price,
      mrp: v ? v.mrp : p.mrp,
      displayName: v ? `${p.name} (${v.label})` : p.name
    };
  };

  /* ---------- State ---------- */
  let cart = load('aara_cart', {});     // { id: qty }
  let favs = load('aara_favs', []);     // [id]
  let orders = load('aara_orders', []);   // saved customer-side
  let coupon = load('aara_coupon', null); // code string
  let filter = { cat: 'All', q: '', sort: 'default' };

  /* ---------- Image fallback ---------- */
  document.addEventListener('error', e => {
    const t = e.target;
    if (t.tagName === 'IMG' && t.dataset.fb && !t.dataset.done) { t.dataset.done = 1; t.src = t.dataset.fb; }
  }, true);
  const fb = () => 'media/logo.jpeg';

  /* ---------- Toast ---------- */
  let toastT;
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2200);
  }

  /* ---------- Panels (drawers / modals) ---------- */
  const overlay = $('#overlay');
  function openPanel(id) {
    $$('.panel.open').forEach(p => p.classList.remove('open'));
    const el = document.getElementById(id); if (!el) return;
    if (id === 'cartDrawer') renderCart();
    if (id === 'favDrawer') renderFavs();
    if (id === 'ordersModal') renderOrders();
    if (id === 'userModal') openUserDashboard();
    if (id === 'adminModal') openAdminDashboard();
    el.classList.add('open'); overlay.classList.add('show'); document.body.classList.add('lock');
  }
  function closePanels() {
    $$('.panel.open').forEach(p => p.classList.remove('open'));
    overlay.classList.remove('show'); document.body.classList.remove('lock');
  }
  document.addEventListener('click', e => {
    const o = e.target.closest('[data-open]');
    if (o) { e.preventDefault(); openPanel(o.dataset.open); return; }
    if (e.target.closest('[data-close]')) { closePanels(); }
  });
  overlay.addEventListener('click', closePanels);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closePanels(); });

  /* ---------- Theme ---------- */
  const root = document.documentElement;
  function setTheme(t) {
    root.setAttribute('data-theme', t); save('aara_theme', t);
    const m = $('meta[name="theme-color"]'); if (m) m.content = t === 'dark' ? '#19100E' : '#6E263B';
  }
  setTheme(load('aara_theme', matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  $('#themeToggle').addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));

  /* ---------- Scroll Reveal ---------- */
  const revealObs = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add('in'); revealObs.unobserve(en.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' })
    : null;
  function observeReveals(scope = document) {
    $$('.reveal:not(.in)', scope).forEach((el, idx) => {
      if (!el.style.transitionDelay && idx < 12) el.style.transitionDelay = `${Math.min(idx * 45, 270)}ms`;
      if (revealObs) revealObs.observe(el);
      else el.classList.add('in');
    });
  }
  $$('.feat, .section-head, .offer, .about-grid, .contact-grid').forEach(el => el.classList.add('reveal'));
  observeReveals();

  /* ---------- Products ---------- */
  const cats = ['All', ...new Set(PRODUCTS.map(p => p.cat))];
  $('#chips').innerHTML = cats.map(c => `<button type="button" role="tab" aria-selected="${c === 'All'}" class="chip${c === 'All' ? ' active' : ''}" data-cat="${c}">${c}</button>`).join('');
  $('#chips').addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    filter.cat = b.dataset.cat;
    $$('.chip').forEach(c => {
      const on = c === b;
      c.classList.toggle('active', on);
      c.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    renderProducts(true);
  });
  $('#searchInput').addEventListener('input', e => { filter.q = e.target.value.trim().toLowerCase(); renderProducts(true); });
  $('#sortSelect').addEventListener('change', e => { filter.sort = e.target.value; renderProducts(true); });

  function renderProducts(immediate = false) {
    let list = PRODUCTS.filter(p =>
      (filter.cat === 'All' || p.cat === filter.cat) &&
      (!filter.q || (p.name + ' ' + p.cat).toLowerCase().includes(filter.q)));
    if (filter.sort === 'low') list.sort((a, b) => a.price - b.price);
    if (filter.sort === 'high') list.sort((a, b) => b.price - a.price);
    if (filter.sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));

    $('#productGrid').innerHTML = list.map(p => {
      const off = Math.round((1 - p.price / p.mrp) * 100);
      return `
      <article class="card${immediate ? '' : ' reveal'}" data-id="${p.id}">
        <div class="media">
          <img class="m1" src="${p.imgs[0]}" data-fb="${fb(p, 1)}" alt="${esc(p.name)} – view 1" loading="lazy">
          <img class="m2" src="${p.imgs[1]}" data-fb="${fb(p, 2)}" alt="${esc(p.name)} – view 2" loading="lazy">
          ${p.badge ? `<span class="tag">${esc(p.badge)}</span>` : ''}
          <button type="button" class="fav-btn${favs.includes(p.id) ? ' active' : ''}" data-fav="${p.id}" aria-label="Add to wishlist"><svg class="i"><use href="#i-heart"/></svg></button>
          <div class="dots"><button type="button" class="on" data-slide="0" aria-label="Image 1"></button><button type="button" data-slide="1" aria-label="Image 2"></button></div>
        </div>
        <div class="info">
          <span class="cat">${esc(p.cat)}</span>
          <h3>${esc(p.name)}</h3>
          <div class="price"><b>${money(p.price)}</b><s>${money(p.mrp)}</s><span class="off">${off}% off</span></div>
          <div class="actions">
            <button type="button" class="btn btn-primary" data-add="${p.id}">Add to Cart</button>
            <button type="button" class="btn btn-ghost" data-buy="${p.id}">Buy Now</button>
          </div>
        </div>
      </article>`;
    }).join('');
    $('#emptyMsg').hidden = list.length > 0;
    if (!immediate) observeReveals($('#productGrid'));
  }

  $('#productGrid').addEventListener('click', e => {
    const card = e.target.closest('.card'); if (!card) return;
    const add = e.target.closest('[data-add]');
    const buy = e.target.closest('[data-buy]');
    const fav = e.target.closest('[data-fav]');
    const dot = e.target.closest('[data-slide]');
    if (add) { addToCart(add.dataset.add); return; }
    if (buy) { addToCart(buy.dataset.buy, true); openPanel('cartDrawer'); return; }
    if (fav) { toggleFav(+fav.dataset.fav); return; }
    if (dot) { setSlide(card.querySelector('.media'), +dot.dataset.slide); return; }
    openProduct(+card.dataset.id);
  });
  function setSlide(media, i) {
    media.classList.toggle('show2', i === 1);
    $$('.dots button', media).forEach((b, k) => b.classList.toggle('on', k === i));
  }

  /* ---------- Full-Screen Product View ---------- */
  let activePd = { id: null, varIdx: 0, imgIdx: 0 };
  function setPdImage(idx) {
    const p = byId(activePd.id); if (!p) return;
    activePd.imgIdx = (idx + 2) % 2;
    const main = $('#pdMainImg');
    main.src = p.imgs[activePd.imgIdx];
    main.dataset.fb = fb(p, activePd.imgIdx + 1);
    main.alt = `${p.name} – view ${activePd.imgIdx + 1}`;
    $$('#pdThumbs .pd-thumb').forEach((t, i) => t.classList.toggle('active', i === activePd.imgIdx));
  }
  function updatePdVariant(vi) {
    const p = byId(activePd.id); if (!p) return;
    activePd.varIdx = vi;
    const v = p.variants && p.variants[vi];
    const price = v ? v.price : p.price;
    const mrp = v ? v.mrp : p.mrp;
    const size = v ? v.size : p.size;
    const off = Math.round((1 - price / mrp) * 100);
    $('#pdSize').textContent = size;
    $('#pdPrice').textContent = money(price);
    $('#pdMrp').textContent = money(mrp);
    $('#pdOff').textContent = `${off}% off`;
    const askText = `Hi ${CFG.brand}, I'd like to enquire / customise:\n*${p.name}*${v ? ` (${v.label})` : ''}\nSize: ${size}\nPrice: ${money(price)}`;
    $('#pdWaAsk').href = `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(askText)}`;
    $$('#pdVariants .pd-var').forEach((b, i) => b.classList.toggle('active', i === vi));
  }
  function openProduct(id) {
    const p = byId(id); if (!p) return;
    activePd = { id: p.id, varIdx: 0, imgIdx: 0 };
    $('#pdCat').textContent = p.cat;
    $('#pdTitle').textContent = p.name;
    $('#pdName').textContent = p.name;
    $('#pdDesc').textContent = p.desc || 'Handcrafted gift item from Aara Giftz, Nungambakkam, Chennai.';
    const badge = $('#pdBadge');
    badge.hidden = !p.badge;
    if (p.badge) badge.textContent = p.badge;

    const favBtn = $('#pdFavBtn');
    favBtn.dataset.fav = p.id;
    favBtn.classList.toggle('active', favs.includes(p.id));

    $('#pdThumb0').src = p.imgs[0]; $('#pdThumb0').dataset.fb = fb(p, 1);
    $('#pdThumb1').src = p.imgs[1]; $('#pdThumb1').dataset.fb = fb(p, 2);
    setPdImage(0);

    const vWrap = $('#pdVariantsWrap');
    const vList = $('#pdVariants');
    if (p.variants && p.variants.length) {
      vWrap.hidden = false;
      vList.innerHTML = p.variants.map((v, i) => `<button type="button" class="pd-var${i === 0 ? ' active' : ''}" data-vi="${i}">${esc(v.label)} • ${money(v.price)}</button>`).join('');
    } else {
      vWrap.hidden = true;
      vList.innerHTML = '';
    }
    updatePdVariant(0);

    // Related products (same category first, then others)
    const sameCat = PRODUCTS.filter(x => x.id !== p.id && x.cat === p.cat);
    const others = PRODUCTS.filter(x => x.id !== p.id && x.cat !== p.cat);
    const rel = [...sameCat, ...others].slice(0, 4);
    $('#pdRelated').innerHTML = rel.map(r => `
      <article class="pd-rel-card" data-rel-id="${r.id}">
        <img src="${r.imgs[0]}" data-fb="${fb(r, 1)}" alt="${esc(r.name)}" loading="lazy">
        <div>
          <h4>${esc(r.name)}</h4>
          <b>${money(r.price)}</b>
        </div>
      </article>`).join('');

    openPanel('productModal');
    $('#pdBody').scrollTop = 0;
  }
  $('#pdPrev').addEventListener('click', () => setPdImage(activePd.imgIdx - 1));
  $('#pdNext').addEventListener('click', () => setPdImage(activePd.imgIdx + 1));
  let touchX = 0;
  $('.pd-main').addEventListener('touchstart', e => { touchX = e.changedTouches[0].clientX; }, { passive: true });
  $('.pd-main').addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 36) setPdImage(activePd.imgIdx + (dx < 0 ? 1 : -1));
  }, { passive: true });
  $('#pdThumbs').addEventListener('click', e => {
    const b = e.target.closest('[data-pd-img]');
    if (b) setPdImage(+b.dataset.pdImg);
  });
  $('#pdVariants').addEventListener('click', e => {
    const b = e.target.closest('[data-vi]');
    if (b) updatePdVariant(+b.dataset.vi);
  });
  $('#pdFavBtn').addEventListener('click', () => { if (activePd.id) toggleFav(activePd.id); });
  $('#pdAddBtn').addEventListener('click', () => {
    const p = byId(activePd.id); if (!p) return;
    const key = p.variants ? `${p.id}:${activePd.varIdx}` : String(p.id);
    addToCart(key);
  });
  $('#pdBuyBtn').addEventListener('click', () => {
    const p = byId(activePd.id); if (!p) return;
    const key = p.variants ? `${p.id}:${activePd.varIdx}` : String(p.id);
    addToCart(key, true);
    openPanel('cartDrawer');
  });
  $('#pdRelated').addEventListener('click', e => {
    const card = e.target.closest('[data-rel-id]');
    if (card) openProduct(+card.dataset.relId);
  });

  /* ---------- Favourites ---------- */
  function toggleFav(id, silent = false) {
    const i = favs.indexOf(id);
    if (i > -1) { favs.splice(i, 1); if (!silent) toast('Removed from wishlist'); }
    else { favs.push(id); if (!silent) toast('Added to wishlist ♥'); }
    save('aara_favs', favs); updateBadges(true);
    $$(`[data-fav="${id}"]`).forEach(b => b.classList.toggle('active', favs.includes(id)));
    if ($('#favDrawer').classList.contains('open')) renderFavs();
  }
  function renderFavs() {
    const box = $('#favItems');
    if (!favs.length) {
      box.innerHTML = `<div class="empty-box"><svg class="i"><use href="#i-heart"/></svg><p>Your wishlist is empty.</p></div>`; return;
    }
    box.innerHTML = favs.map(id => {
      const p = byId(id); if (!p) return '';
      return `<div class="line">
        <img src="${p.imgs[0]}" data-fb="${fb(p, 1)}" alt="${esc(p.name)}">
        <div><h4>${esc(p.name)}</h4><div class="lp">${money(p.price)}</div>
          <button type="button" class="go" data-fav-add="${p.id}">Move to cart</button></div>
        <button type="button" class="rm" data-fav-rm="${p.id}" aria-label="Remove"><svg class="i"><use href="#i-trash"/></svg></button>
      </div>`;
    }).join('');
  }
  $('#favItems').addEventListener('click', e => {
    const a = e.target.closest('[data-fav-add]'), r = e.target.closest('[data-fav-rm]');
    if (a) { const id = +a.dataset.favAdd; addToCart(id, true); toggleFav(id, true); toast('Moved to cart 🛍️'); }
    if (r) toggleFav(+r.dataset.favRm);
  });

  /* ---------- Cart ---------- */
  function addToCart(key, silent) {
    const info = parseKey(key); if (!info) return;
    cart[info.key] = Math.min((parseInt(cart[info.key], 10) || 0) + 1, 20);
    saveCart(true); if (!silent) toast('Added to cart 🛍️');
  }
  function saveCart(animate = false) { save('aara_cart', cart); updateBadges(animate); renderCart(); }

  function calc() {
    const items = Object.entries(cart)
      .map(([key, q]) => {
        const info = parseKey(key);
        return info ? { ...info, q: Math.min(20, parseInt(q, 10) || 0) } : null;
      })
      .filter(x => x && x.q > 0);
    const sub = items.reduce((s, x) => s + x.price * x.q, 0);
    let disc = 0;
    const c = coupon && CFG.coupons[coupon];
    if (c && sub >= c.min) {
      disc = c.type === 'percent' ? sub * c.value / 100 : c.value;
      if (c.cap) disc = Math.min(disc, c.cap);
      disc = Math.min(disc, sub);
    }
    const after = sub - disc;
    const ship = !items.length ? 0 : (after >= CFG.freeShipAbove ? 0 : CFG.shipFee);
    return { items, sub, disc: Math.round(disc), ship, total: Math.round(after + ship), count: items.reduce((s, x) => s + x.q, 0) };
  }

  function renderCart() {
    const t = calc(), box = $('#cartItems'), foot = $('#cartFoot');
    foot.hidden = !t.items.length;
    if (!t.items.length) {
      box.innerHTML = `<div class="empty-box"><svg class="i"><use href="#i-cart"/></svg><p>Your cart is empty.</p><br><a href="#shop" class="btn btn-primary" data-close>Start shopping</a></div>`;
      return;
    }
    box.innerHTML = t.items.map(({ key, p, displayName, price, q }) => `
      <div class="line">
        <img src="${p.imgs[0]}" data-fb="${fb(p, 1)}" alt="${esc(displayName)}">
        <div>
          <h4>${esc(displayName)}</h4>
          <div class="lp">${money(price)}</div>
          <div class="qty">
            <button type="button" data-dec="${esc(key)}" aria-label="Decrease"><svg class="i"><use href="#i-minus"/></svg></button>
            <span>${q}</span>
            <button type="button" data-inc="${esc(key)}" aria-label="Increase"><svg class="i"><use href="#i-plus"/></svg></button>
          </div>
        </div>
        <button type="button" class="rm" data-rm="${esc(key)}" aria-label="Remove"><svg class="i"><use href="#i-trash"/></svg></button>
      </div>`).join('');

    // coupon state
    const c = coupon && CFG.coupons[coupon];
    const msg = $('#couponMsg');
    if (coupon && c && t.sub >= c.min) { msg.className = 'coupon-msg ok'; msg.textContent = `✓ ${coupon} applied – ${c.text}`; }
    else if (coupon && c) { msg.className = 'coupon-msg err'; msg.textContent = `${coupon} needs a minimum order of ${money(c.min)}`; }
    else { msg.className = 'coupon-msg'; msg.textContent = 'Try AARA10, WELCOME50 or FESTIVE15'; }

    $('#sumSub').textContent = money(t.sub);
    $('#sumCode').textContent = t.disc ? `(${coupon})` : '';
    $('#sumDisc').textContent = '-' + money(t.disc);
    $('.sum .disc').style.display = t.disc ? 'flex' : 'none';
    $('#sumShip').textContent = t.ship ? money(t.ship) : 'FREE';
    $('#sumTotal').textContent = money(t.total);
  }

  $('#cartItems').addEventListener('click', e => {
    const inc = e.target.closest('[data-inc]'), dec = e.target.closest('[data-dec]'), rm = e.target.closest('[data-rm]');
    if (inc) { const k = inc.dataset.inc; cart[k] = Math.min((parseInt(cart[k], 10) || 0) + 1, 20); saveCart(); }
    if (dec) { const k = dec.dataset.dec; cart[k] = (parseInt(cart[k], 10) || 1) - 1; if (cart[k] <= 0) delete cart[k]; saveCart(); }
    if (rm) { delete cart[rm.dataset.rm]; saveCart(); toast('Item removed'); }
  });

  $('#applyCoupon').addEventListener('click', () => {
    const code = $('#couponInput').value.trim().toUpperCase();
    if (!code) { toast('Enter a coupon code'); return; }
    const c = CFG.coupons[code];
    if (!c) { coupon = null; save('aara_coupon', null); renderCart(); const m = $('#couponMsg'); m.className = 'coupon-msg err'; m.textContent = 'Invalid coupon code'; return; }
    coupon = code; save('aara_coupon', coupon); renderCart(); $('#couponInput').value = '';
  });
  $('#couponInput').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('#applyCoupon').click(); } });

  function popBadge(el) {
    el.classList.remove('pop');
    void el.offsetWidth;
    el.classList.add('pop');
  }
  function updateBadges(animate = false) {
    const n = calc().count;
    ['cartCount', 'fabCount'].forEach(id => {
      const el = $('#' + id);
      el.textContent = n;
      el.dataset.zero = n ? '0' : '1';
      if (animate && n) popBadge(el);
    });
    const f = $('#favCount');
    f.textContent = favs.length;
    f.dataset.zero = favs.length ? '0' : '1';
    if (animate && favs.length) popBadge(f);
  }

  /* ---------- Checkout ---------- */
  const form = $('#checkoutForm');
  const dateInput = $('#deliveryDate');
  (function setMinDate() {
    const d = new Date();
    const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
    dateInput.min = local.toISOString().slice(0, 10);
  })();
  ['phone', 'pincode'].forEach(k => {
    form[k].addEventListener('input', e => { e.target.value = e.target.value.replace(/\D/g, ''); });
  });

  $('#checkoutBtn').addEventListener('click', () => {
    if (!calc().items.length) return;
    $('#coTotal').textContent = money(calc().total);
    $('#formErr').textContent = '';
    const u = currentUser;
    const last = orders[0];
    if (u && !form.name.value) {
      form.name.value = u.name || '';
      form.phone.value = u.phone || '';
      if (u.email) form.email.value = u.email;
      form.address.value = u.address || '';
      if (u.city) form.city.value = u.city;
      form.pincode.value = u.pincode || '';
    } else if (last && !form.name.value) {
      form.name.value = last.customer.name || '';
      form.phone.value = last.customer.phone || '';
      if (last.customer.email) form.email.value = last.customer.email;
      form.address.value = last.customer.address || '';
      if (last.customer.city) form.city.value = last.customer.city;
      form.pincode.value = last.customer.pincode || '';
    }
    if (!form.city.value.trim()) form.city.value = 'Chennai';
    openPanel('checkoutModal');
  });

  function newOrderId() {
    const d = new Date();
    const ymd = String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
    let id;
    do { id = `AG${ymd}${Math.floor(1000 + Math.random() * 9000)}`; } while (orders.some(o => o.id === id));
    return id;
  }

  function waText(o) {
    const L = [];
    L.push(`*NEW ORDER – ${CFG.brand}*`);
    L.push(`Order ID: *${o.id}*`);
    L.push(`Date: ${new Date(o.date).toLocaleString('en-IN')}`);
    L.push('------------------------');
    L.push('*Customer*');
    L.push(`Name: ${o.customer.name}`);
    L.push(`Phone: ${o.customer.phone}`);
    if (o.customer.email) L.push(`Email: ${o.customer.email}`);
    L.push(`Address: ${o.customer.address}, ${o.customer.city} - ${o.customer.pincode}`);
    if (o.customer.date) L.push(`Delivery date: ${o.customer.date}`);
    if (o.customer.note) L.push(`Notes: ${o.customer.note}`);
    L.push('------------------------');
    L.push('*Items*');
    o.items.forEach((it, i) => L.push(`${i + 1}. ${it.name} x${it.qty} = ${money(it.price * it.qty)}`));
    L.push('------------------------');
    L.push(`Subtotal: ${money(o.sub)}`);
    if (o.disc) L.push(`Discount (${o.coupon}): -${money(o.disc)}`);
    L.push(`Delivery: ${o.ship ? money(o.ship) : 'FREE'}`);
    L.push(`*Final Amount: ${money(o.total)}*`);
    L.push(`Payment: ${o.payment}`);
    return L.join('\n');
  }
  const waLink = o => `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(waText(o))}`;

  let lastPlacedOrder = null;

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const err = $('#formErr'); err.textContent = '';
    const f = Object.fromEntries(new FormData(form).entries());
    const t = calc();
    if (!t.items.length) { err.textContent = 'Your cart is empty.'; return; }
    if (f.name.trim().length < 2) { err.textContent = 'Please enter your name.'; return; }
    if (!/^[6-9]\d{9}$/.test(f.phone.trim())) { err.textContent = 'Enter a valid 10-digit mobile number.'; return; }
    if (f.email && !/^\S+@\S+\.\S+$/.test(f.email.trim())) { err.textContent = 'Enter a valid email or leave it blank.'; return; }
    if (f.address.trim().length < 8) { err.textContent = 'Please enter your full delivery address.'; return; }
    if (f.city.trim().length < 2) { err.textContent = 'Please enter your city.'; return; }
    if (!/^\d{6}$/.test(f.pincode.trim())) { err.textContent = 'Enter a valid 6-digit pincode.'; return; }

    const order = {
      id: newOrderId(),
      date: new Date().toISOString(),
      status: 'Order Placed',
      customer: {
        name: f.name.trim(), phone: f.phone.trim(), email: (f.email || '').trim(), address: f.address.trim(),
        city: f.city.trim(), pincode: f.pincode.trim(), date: f.date || '', note: (f.note || '').trim()
      },
      items: t.items.map(({ p, displayName, price, q }) => ({ id: p.id, name: displayName, price, qty: q, img: p.imgs[0] })),
      sub: t.sub, disc: t.disc, coupon: t.disc ? coupon : '', ship: t.ship, total: t.total,
      payment: f.payment
    };

    orders.unshift(order); save('aara_orders', orders);
    const link = waLink(order);
    window.open(link, '_blank', 'noopener');

    const res = await submitOrderToBackend(order);
    if (res && res.token && res.user) {
      userToken = res.token;
      currentUser = res.user;
      save('aara_user_token', userToken);
      save('aara_user_profile', currentUser);
    }

    cart = {}; coupon = null; save('aara_cart', cart); save('aara_coupon', null);
    updateBadges(); renderCart(); form.reset(); form.city.value = 'Chennai';

    lastPlacedOrder = { id: order.id, wa: link };
    $('#successId').textContent = order.id;
    $('#successWa').href = link;

    // Navigate directly to customer dashboard and push to set PIN for future use
    toast('Order placed! Check your dashboard.');
    openPanel('userModal');
  });

  $('#copyId').addEventListener('click', () => {
    const id = $('#successId').textContent;
    (navigator.clipboard ? navigator.clipboard.writeText(id) : Promise.reject())
      .then(() => toast('Order ID copied'), () => toast('Order ID: ' + id));
  });

  /* ---------- My Orders ---------- */
  function renderOrders() {
    const box = $('#ordersList');
    $('#clearOrders').hidden = !orders.length;
    if (!orders.length) {
      box.innerHTML = `<div class="empty-box"><svg class="i"><use href="#i-package"/></svg><p>No orders yet.<br>Your placed orders will appear here.</p></div>`; return;
    }
    box.innerHTML = orders.map(o => `
      <div class="order">
        <div class="o-top">
          <div><b>${esc(o.id)}</b><small>${new Date(o.date).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</small></div>
          <span class="status">${esc(o.status)}</span>
        </div>
        <ul class="o-items">${o.items.map(i => `<li><span>${esc(i.name)} × ${i.qty}</span><span>${money(i.price * i.qty)}</span></li>`).join('')}</ul>
        <div class="o-total"><span>Total paid / payable</span><span>${money(o.total)}</span></div>
        <div class="o-addr">📍 ${esc(o.customer.name)}, ${esc(o.customer.address)}, ${esc(o.customer.city)} – ${esc(o.customer.pincode)}<br>💳 ${esc(o.payment)}</div>
        <a class="btn btn-whatsapp block" target="_blank" rel="noopener" href="${waLink(o)}"><svg class="i"><use href="#i-whatsapp"/></svg> Send / follow up on WhatsApp</a>
      </div>`).join('');
  }
  $('#clearOrders').addEventListener('click', () => {
    if (confirm('Clear all saved orders from this device?')) { orders = []; save('aara_orders', orders); renderOrders(); }
  });

  /* ---------- Scroll behaviour ---------- */
  const header = $('#header'), toTop = $('#toTop');
  addEventListener('scroll', () => {
    header.classList.toggle('scrolled', scrollY > 10);
    toTop.classList.toggle('show', scrollY > 500);
  }, { passive: true });
  toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- Full-Stack API + Local Fallback ---------- */
  let userToken = load('aara_user_token', '');
  let currentUser = load('aara_user_profile', null);
  let adminToken = load('aara_admin_token', '');
  let useLocalDb = false;

  const DEFAULT_GIFT_CARDS = [
    { id: 1, title: 'Free Pipe Cleaner Rose', description: 'Handcrafted single pipe cleaner rose with gift wrap – unlocked every 3 orders (T&C apply).', img: 'media/products/p3_1.png' },
    { id: 2, title: 'Mini Polaroid Set (4 pcs)', description: '4 custom glossy Polaroid prints of your favourite memories.', img: 'media/products/p13_1.png' },
    { id: 3, title: 'Cute Pipe Cleaner Butterfly', description: 'Handmade pastel butterfly topper for your next bouquet or gift.', img: 'media/products/p9_1.png' },
    { id: 4, title: 'Surprise Keychain Gift', description: 'Aesthetic handmade keychain added free to your next order.', img: 'media/products/p39_1.png' }
  ];

  function getLocalDb() {
    return {
      products: load('aara_db_products', DEFAULT_PRODUCTS.map((p, i) => ({ ...p, sort_order: i + 1, is_active: true }))),
      users: load('aara_db_users', []),
      orders: load('aara_db_orders', []),
      giftCards: load('aara_db_giftcards', DEFAULT_GIFT_CARDS),
      userGifts: load('aara_db_usergifts', []),
      resetRequests: load('aara_db_resets', [])
    };
  }
  function saveLocalDb(db) {
    save('aara_db_products', db.products);
    save('aara_db_users', db.users);
    save('aara_db_orders', db.orders);
    save('aara_db_giftcards', db.giftCards);
    save('aara_db_usergifts', db.userGifts);
    save('aara_db_resets', db.resetRequests);
  }

  async function api(path, method = 'GET', body = null, token = '') {
    if (location.protocol === 'file:') throw new Error('LOCAL_MODE');
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers.Authorization = `Bearer ${token}`;
    const res = await fetch('/api' + path, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined
    });
    const ct = res.headers.get('content-type') || '';
    if (!ct.includes('application/json')) throw new Error('LOCAL_MODE');
    const data = await res.json();
    if (!res.ok) {
      if (res.status === 503 || res.status === 404) throw new Error('LOCAL_MODE');
      const e = new Error(data.error || 'Request failed');
      e.status = res.status;
      throw e;
    }
    return data;
  }

  async function syncProductsFromServer() {
    try {
      const res = await api('/products');
      if (res.products && res.products.length) {
        PRODUCTS = res.products;
        renderProducts(true);
      }
    } catch {
      useLocalDb = true;
      const db = getLocalDb();
      PRODUCTS = db.products.filter(p => p.is_active !== false).sort((a, b) => (a.sort_order || a.id) - (b.sort_order || b.id));
      renderProducts(true);
    }
  }

  async function submitOrderToBackend(order) {
    try {
      return await api('/orders', 'POST', order);
    } catch {
      const db = getLocalDb();
      db.orders.unshift({ ...order, user_phone: order.customer.phone, customer_name: order.customer.name, created_at: order.date });
      let u = db.users.find(x => x.phone === order.customer.phone);
      let needsPin = true;
      if (u) {
        needsPin = !u.registered;
        u.order_count = (u.order_count || 0) + 1;
        if (!u.address) u.address = order.customer.address;
        if (!u.pincode) u.pincode = order.customer.pincode;
      } else {
        u = {
          id: Date.now(), phone: order.customer.phone, name: order.customer.name,
          email: order.customer.email || '', pin: '', registered: false, needs_pin: 1,
          birthday: '', wedding_date: '', address: order.customer.address,
          city: order.customer.city, pincode: order.customer.pincode, order_count: 1
        };
        db.users.push(u);
      }
      saveLocalDb(db);
      return { ok: true, id: order.id, needsPin, token: 'local-' + u.phone, user: { ...u, needs_pin: needsPin ? 1 : 0 } };
    }
  }

  /* ---------- User Auth & Dashboard ---------- */
  $$('[data-auth-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.authTab;
      $$('[data-auth-tab]').forEach(b => b.classList.toggle('active', b === btn));
      $('#loginForm').hidden = tab !== 'login';
      $('#registerForm').hidden = tab !== 'register';
      $('#forgotForm').hidden = tab !== 'forgot';
    });
  });

  $$('[data-udash-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.udashTab;
      $$('[data-udash-tab]').forEach(b => b.classList.toggle('active', b === btn));
      $('#uOrdersTab').hidden = tab !== 'orders';
      $('#uProfileForm').hidden = tab !== 'profile';
    });
  });

  ['#loginForm input[name="phone"]', '#registerForm input[name="phone"]', '#forgotForm input[name="phone"]',
    '#loginForm input[name="pin"]', '#registerForm input[name="pin"]', '#uProfileForm input[name="pincode"]'].forEach(sel => {
      const el = $(sel);
      if (el) el.addEventListener('input', e => { e.target.value = e.target.value.replace(/\D/g, ''); });
    });

  function openUserDashboard() {
    const loggedIn = !!(userToken && currentUser);
    $('#userAuthView').hidden = loggedIn;
    $('#userDashView').hidden = !loggedIn;
    $('#userModalTitle').textContent = loggedIn ? 'My Account & Gifts' : 'Customer Login / Register';
    if (loggedIn) loadUserDashboardData();
  }

  async function loadUserDashboardData() {
    let data = null;
    try {
      data = await api('/user/me', 'GET', null, userToken);
    } catch (ex) {
      if (ex.status === 401) {
        userToken = ''; currentUser = null;
        save('aara_user_token', ''); save('aara_user_profile', null);
        openUserDashboard();
        return;
      }
      if (ex.message !== 'LOCAL_MODE') { toast(ex.message); return; }
      const db = getLocalDb();
      const u = db.users.find(x => x.phone === currentUser?.phone) || currentUser;
      const uOrders = db.orders.filter(o => (o.user_phone || o.customer?.phone) === u.phone);
      const uGifts = db.userGifts.filter(g => g.user_phone === u.phone);
      data = { user: u, orders: uOrders, gifts: uGifts };
    }
    if (!data?.user) return;
    currentUser = data.user;
    save('aara_user_profile', currentUser);

    $('#uDashName').textContent = currentUser.name || 'Valued Customer';
    $('#uDashPhone').textContent = `+91 ${currentUser.phone}`;

    const waBar = $('#lastOrderWaBar');
    if (lastPlacedOrder) {
      waBar.hidden = false;
      $('#dashLastOrderId').textContent = lastPlacedOrder.id;
      $('#dashLastOrderWa').href = lastPlacedOrder.wa;
    } else {
      waBar.hidden = true;
    }

    const pinForm = $('#setPinForm');
    const needsPin = !!(currentUser.needs_pin || currentUser.registered === false);
    pinForm.hidden = !needsPin;
    $('#setPinErr').textContent = '';

    const count = Number(currentUser.order_count || data.orders.length || 0);
    const mod = count % 3;
    const progress = count > 0 && mod === 0 ? 100 : Math.round((mod / 3) * 100);
    const left = mod === 0 ? 3 : 3 - mod;
    $('#uOrderCountBadge').textContent = `${count} Order${count === 1 ? '' : 's'}`;
    $('#uLoyaltyFill').style.width = `${progress}%`;
    $('#uLoyaltyText').textContent = count >= 3 && mod === 0
      ? '🎉 You just reached a 3-order milestone! Our team will assign your Unique Gift shortly (T&C apply).'
      : `Place ${left} more order${left === 1 ? '' : 's'} to unlock your next Unique Gift! (Every 3 orders • T&C apply)`;

    const gBox = $('#uGiftsList');
    gBox.innerHTML = data.gifts.length
      ? data.gifts.map(g => {
        const code = g.voucher_code || `AARA-GIFT-${String(g.id).slice(-4)}`;
        const waClaim = `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(`Hi ${CFG.brand}, I scratched & unlocked my loyalty gift!\nGift: *${g.gift_title}*\nVoucher Code: *${code}*\nPhone: ${currentUser.phone}`)}`;
        return `<div class="scratch-card" data-gift-id="${g.id}">
            <div class="scratch-box">
              <b>🎁 ${esc(g.gift_title)}</b>
              <span class="voucher-code">${esc(code)}</span>
              <small class="muted">${esc(g.gift_note || 'Every 3 Orders Loyalty Gift • T&C Apply')}</small>
              ${g.is_scratched ? '' : `<canvas class="scratch-canvas" data-scratch="${g.id}"></canvas>`}
            </div>
            <div class="scratch-foot">
              ${g.is_scratched ? '<span class="pill-eligible">Revealed ✓</span>' : `<button type="button" class="btn btn-ghost sm" data-reveal-gift="${g.id}">Tap to Reveal</button>`}
              <a class="btn btn-whatsapp sm" href="${waClaim}" target="_blank" rel="noopener">Claim on WhatsApp</a>
            </div>
          </div>`;
      }).join('')
      : '';
    initScratchCards();

    const oBox = $('#uOrdersTab');
    oBox.innerHTML = data.orders.length
      ? data.orders.map(o => {
        const items = o.items || [];
        const dt = o.created_at || o.date;
        return `<div class="order">
            <div class="o-top">
              <div><b>${esc(o.id)}</b><small>${new Date(dt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</small></div>
              <span class="status">${esc(o.status)}</span>
            </div>
            <ul class="o-items">${items.map(i => `<li><span>${esc(i.name)} × ${i.qty}</span><span>${money(i.price * i.qty)}</span></li>`).join('')}</ul>
            <div class="o-total"><span>Total</span><span>${money(o.total)}</span></div>
            <button type="button" class="btn btn-ghost sm block" data-view-invoice="${esc(o.id)}">View Invoice</button>
          </div>`;
      }).join('')
      : `<div class="empty-box"><svg class="i"><use href="#i-package"/></svg><p>No orders yet.</p></div>`;

    const pf = $('#uProfileForm');
    pf.name.value = currentUser.name || '';
    pf.email.value = currentUser.email || '';
    pf.birthday.value = currentUser.birthday || '';
    pf.wedding_date.value = currentUser.wedding_date || '';
    pf.address.value = currentUser.address || '';
    pf.city.value = currentUser.city || 'Chennai';
    pf.pincode.value = currentUser.pincode || '';
  }

  $('#loginForm').addEventListener('submit', async e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target).entries());
    const errEl = $('#loginErr'); errEl.textContent = '';
    try {
      let res;
      try {
        res = await api('/auth/login', 'POST', f);
      } catch (ex) {
        if (ex.message !== 'LOCAL_MODE') throw ex;
        const db = getLocalDb();
        const u = db.users.find(x => x.phone === f.phone && x.registered);
        if (!u) throw new Error('Account not found. Please register first.');
        if (u.pin !== f.pin) throw new Error('Incorrect PIN. Contact admin on WhatsApp or use Email reset.');
        res = { token: 'local-' + u.phone, user: u };
      }
      userToken = res.token; currentUser = res.user;
      save('aara_user_token', userToken); save('aara_user_profile', currentUser);
      toast('Welcome back!');
      openUserDashboard();
    } catch (ex) {
      errEl.textContent = ex.message;
    }
  });

  $('#registerForm').addEventListener('submit', async e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target).entries());
    const errEl = $('#regErr'); errEl.textContent = '';
    if (!/^[6-9]\d{9}$/.test(f.phone)) { errEl.textContent = 'Enter a valid 10-digit mobile number.'; return; }
    if (!/^\d{4,6}$/.test(f.pin)) { errEl.textContent = 'PIN must be 4 to 6 digits.'; return; }
    try {
      let res;
      try {
        res = await api('/auth/register', 'POST', f);
      } catch (ex) {
        if (ex.message !== 'LOCAL_MODE') throw ex;
        const db = getLocalDb();
        let u = db.users.find(x => x.phone === f.phone);
        if (u && u.registered) throw new Error('Phone already registered. Please login.');
        if (u) {
          Object.assign(u, { name: f.name.trim(), email: f.email.trim(), pin: f.pin, birthday: f.birthday, wedding_date: f.wedding_date, registered: true });
        } else {
          u = { id: Date.now(), phone: f.phone, name: f.name.trim(), email: f.email.trim(), pin: f.pin, birthday: f.birthday || '', wedding_date: f.wedding_date || '', address: '', city: 'Chennai', pincode: '', order_count: 0, registered: true };
          db.users.push(u);
        }
        saveLocalDb(db);
        res = { token: 'local-' + u.phone, user: u };
      }
      userToken = res.token; currentUser = res.user;
      save('aara_user_token', userToken); save('aara_user_profile', currentUser);
      toast('Account created!');
      openUserDashboard();
    } catch (ex) {
      errEl.textContent = ex.message;
    }
  });

  $('#forgotForm').addEventListener('submit', async e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target).entries());
    const msgEl = $('#forgotMsg'); msgEl.textContent = '';
    if (!/^[6-9]\d{9}$/.test(f.phone)) { msgEl.textContent = 'Enter a valid 10-digit mobile number.'; return; }

    $('#forgotWaBtn').href = `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(`Hi ${CFG.brand}, please reset my account PIN for mobile number: ${f.phone}`)}`;
    try {
      await api('/auth/forgot', 'POST', f);
    } catch {
      const db = getLocalDb();
      db.resetRequests.unshift({ id: Date.now(), user_phone: f.phone, email: f.email || '', status: 'Pending', created_at: new Date().toISOString() });
      saveLocalDb(db);
    }

    const ejs = CFG.emailjs;
    if (window.emailjs && ejs.serviceId && !ejs.serviceId.startsWith('YOUR_')) {
      try {
        await window.emailjs.send(ejs.serviceId, ejs.templateId, {
          user_phone: f.phone,
          user_email: f.email || 'Not provided',
          brand_name: CFG.brand,
          support_whatsapp: '+91 94888 37140'
        }, ejs.publicKey);
        msgEl.style.color = 'var(--success)';
        msgEl.textContent = 'Reset request sent via EmailJS! Admin will update your PIN shortly.';
        return;
      } catch {
        // fall through to WhatsApp instruction
      }
    }
    msgEl.style.color = 'var(--primary)';
    msgEl.textContent = 'Reset request logged! Tap WhatsApp below for instant PIN reset by Admin.';
  });

  $('#uProfileForm').addEventListener('submit', async e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target).entries());
    try {
      await api('/user/profile', 'PUT', f, userToken);
    } catch {
      const db = getLocalDb();
      const u = db.users.find(x => x.phone === currentUser.phone);
      if (u) Object.assign(u, f);
      saveLocalDb(db);
    }
    Object.assign(currentUser, f);
    save('aara_user_profile', currentUser);
    toast('Profile & special dates saved!');
  });

  $('#setPinForm input[name="pin"]').addEventListener('input', e => {
    e.target.value = e.target.value.replace(/\D/g, '');
  });
  $('#setPinForm').addEventListener('submit', async e => {
    e.preventDefault();
    const pin = e.target.pin.value.trim();
    const errEl = $('#setPinErr'); errEl.textContent = '';
    if (!/^\d{4,6}$/.test(pin)) { errEl.textContent = 'PIN must be 4 to 6 digits.'; return; }
    try {
      await api('/user/set-pin', 'POST', { pin }, userToken);
    } catch (ex) {
      if (ex.message !== 'LOCAL_MODE') { errEl.textContent = ex.message; return; }
      const db = getLocalDb();
      const u = db.users.find(x => x.phone === currentUser.phone);
      if (u) { u.pin = pin; u.registered = true; u.needs_pin = 0; saveLocalDb(db); }
    }
    currentUser.needs_pin = 0;
    currentUser.registered = true;
    save('aara_user_profile', currentUser);
    e.target.reset();
    e.target.hidden = true;
    toast('🔐 PIN saved! Use your phone & PIN anytime.');
  });

  $('#userLogoutBtn').addEventListener('click', () => {
    userToken = ''; currentUser = null; lastPlacedOrder = null;
    save('aara_user_token', ''); save('aara_user_profile', null);
    openUserDashboard();
  });

  /* ---------- Admin Dashboard ---------- */
  let adminData = { products: [], orders: [], users: [], giftCards: [], userGifts: [], resetRequests: [] };

  $$('[data-admin-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.adminTab;
      $$('[data-admin-tab]').forEach(b => b.classList.toggle('active', b === btn));
      $('#adminOrdersTab').hidden = tab !== 'orders';
      $('#adminProductsTab').hidden = tab !== 'products';
      $('#adminCustomersTab').hidden = tab !== 'customers';
      $('#adminGiftsTab').hidden = tab !== 'gifts';
    });
  });

  function openAdminDashboard() {
    const loggedIn = !!adminToken;
    $('#adminLoginView').hidden = loggedIn;
    $('#adminDashView').hidden = !loggedIn;
    $('#adminLogoutBtn').hidden = !loggedIn;
    if (loggedIn) loadAdminDashboard();
  }

  $('#adminLoginForm').addEventListener('submit', async e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target).entries());
    const errEl = $('#adminLoginErr'); errEl.textContent = '';
    try {
      let res;
      try {
        res = await api('/admin/login', 'POST', f);
      } catch (ex) {
        if (ex.message !== 'LOCAL_MODE') throw ex;
        if (f.username === 'admin' && f.password === 'Aaragiftz26') {
          res = { token: 'local-admin-token' };
        } else {
          throw new Error('Invalid admin credentials.');
        }
      }
      adminToken = res.token;
      save('aara_admin_token', adminToken);
      openAdminDashboard();
    } catch (ex) {
      errEl.textContent = ex.message;
    }
  });

  $('#adminLogoutBtn').addEventListener('click', () => {
    adminToken = ''; save('aara_admin_token', '');
    openAdminDashboard();
  });

  async function loadAdminDashboard() {
    const dbBar = $('#adminDbStatus');
    let isLive = false;
    try {
      adminData = await api('/admin/dashboard', 'GET', null, adminToken);
      isLive = true;
    } catch (ex) {
      if (ex.status === 401) {
        adminToken = ''; save('aara_admin_token', '');
        openAdminDashboard();
        toast('Session expired. Please login again.');
        return;
      }
      if (ex.message !== 'LOCAL_MODE') {
        dbBar.className = 'admin-db-bar warn';
        dbBar.textContent = '🔴 Database Error: ' + ex.message;
        toast('Admin error: ' + ex.message);
        return;
      }
      adminData = getLocalDb();
    }
    if (isLive) {
      dbBar.className = 'admin-db-bar ok';
      dbBar.textContent = `🟢 Connected to Cloudflare D1 (${adminData.products.length} products • ${adminData.orders.length} orders • ${adminData.users.length} customers)`;
    } else {
      dbBar.className = 'admin-db-bar warn';
      dbBar.textContent = '🟡 Local Browser Mode — Bind D1 database "DB" in Cloudflare Worker Settings for live sync.';
    }
    renderAdminStats();
    renderAdminOrders();
    renderAdminProducts();
    renderAdminCustomers();
    renderAdminGifts();
  }

  function renderAdminStats() {
    const rev = adminData.orders.reduce((s, o) => s + (o.status !== 'Cancelled' ? Number(o.total || 0) : 0), 0);
    const eligible = adminData.users.filter(u => {
      const sent = adminData.userGifts.filter(g => g.user_phone === u.phone).length;
      return Math.floor((u.order_count || 0) / 3) > sent;
    }).length;
    $('#adminStats').innerHTML = `
      <div class="stat-box"><span>Total Orders</span><b>${adminData.orders.length}</b></div>
      <div class="stat-box"><span>Revenue</span><b>${money(rev)}</b></div>
      <div class="stat-box"><span>Customers</span><b>${adminData.users.length}</b></div>
      <div class="stat-box"><span>Gift Eligible (3+)</span><b>${eligible}</b></div>`;
  }

  function renderAdminOrders() {
    const statusFilter = $('#adminOrderFilter').value;
    const q = ($('#adminOrderSearch')?.value || '').trim().toLowerCase();
    const list = adminData.orders.filter(o => {
      const phone = (o.user_phone || o.customer?.phone || '').toLowerCase();
      const name = (o.customer_name || o.customer?.name || '').toLowerCase();
      const matchStatus = statusFilter === 'All' || o.status === statusFilter;
      const matchQ = !q || o.id.toLowerCase().includes(q) || name.includes(q) || phone.includes(q);
      return matchStatus && matchQ;
    });
    const statuses = ['Order Placed', 'Confirmed', 'Packed', 'Delivered', 'Cancelled'];
    $('#adminOrdersList').innerHTML = list.length
      ? list.map(o => {
        const phone = o.user_phone || o.customer?.phone || '';
        const name = o.customer_name || o.customer?.name || '';
        const items = o.items || [];
        const wa = `https://wa.me/91${phone}?text=${encodeURIComponent(`Hi ${name}, update on your ${CFG.brand} Order *${o.id}*: Status is now *${o.status}*.`)}`;
        return `<div class="admin-card">
            <div class="admin-row">
              <div>
                <b>${esc(o.id)}</b> • <span>${esc(name)}</span> (<a href="tel:+91${esc(phone)}">+91 ${esc(phone)}</a>)
                <div class="small muted">${items.map(i => `${esc(i.name)} × ${i.qty}`).join(', ')}</div>
                <div class="small muted">📍 ${esc(o.address || o.customer?.address || '')}, ${esc(o.city || o.customer?.city || '')} – ${esc(o.pincode || o.customer?.pincode || '')}</div>
                ${o.note || o.customer?.note ? `<div class="small">📝 ${esc(o.note || o.customer?.note)}</div>` : ''}
              </div>
              <b>${money(o.total)}</b>
            </div>
            <div class="admin-actions">
              <select data-order-status="${esc(o.id)}">
                ${statuses.map(s => `<option value="${s}"${o.status === s ? ' selected' : ''}>${s}</option>`).join('')}
              </select>
              <button type="button" class="btn btn-ghost sm" data-view-invoice="${esc(o.id)}">Invoice</button>
              <a class="btn btn-whatsapp sm" href="${wa}" target="_blank" rel="noopener">WhatsApp</a>
              <button type="button" class="btn btn-ghost sm" data-del-order="${esc(o.id)}">Delete</button>
            </div>
          </div>`;
      }).join('')
      : '<p class="muted">No orders found.</p>';
  }
  $('#adminOrderFilter').addEventListener('change', renderAdminOrders);
  $('#adminOrderSearch').addEventListener('input', renderAdminOrders);
  $('#adminCustSearch').addEventListener('input', renderAdminCustomers);
  $('#adminRefreshBtn').addEventListener('click', loadAdminDashboard);
  $('#adminOrdersList').addEventListener('change', async e => {
    const sel = e.target.closest('[data-order-status]');
    if (!sel) return;
    const id = sel.dataset.orderStatus, status = sel.value;
    try {
      await api(`/admin/orders/${id}`, 'PUT', { status }, adminToken);
    } catch {
      const db = getLocalDb();
      const o = db.orders.find(x => x.id === id);
      if (o) o.status = status;
      saveLocalDb(db);
    }
    toast(`Order ${id} → ${status}`);
    loadAdminDashboard();
  });
  $('#adminOrdersList').addEventListener('click', async e => {
    const del = e.target.closest('[data-del-order]');
    if (!del) return;
    const id = del.dataset.delOrder;
    if (!confirm(`Delete order ${id}?`)) return;
    try {
      await api(`/admin/orders/${id}`, 'DELETE', null, adminToken);
    } catch {
      const db = getLocalDb();
      db.orders = db.orders.filter(x => x.id !== id);
      saveLocalDb(db);
    }
    toast(`Order ${id} deleted`);
    loadAdminDashboard();
  });

  function renderAdminProducts() {
    const list = adminData.products;
    $('#adminProductsList').innerHTML = list.map((p, idx) => `
      <div class="admin-card">
        <div class="admin-row">
          <div>
            <b>#${idx + 1} ${esc(p.name)}</b> <span class="small muted">(${esc(p.cat)})</span>
            <div class="small muted">Offer: <b>${money(p.price)}</b> • MRP: <s>${money(p.mrp)}</s> • Size: ${esc(p.size)} ${p.is_active === false ? '• <b>Hidden</b>' : ''}</div>
          </div>
          <div class="admin-actions">
            <button type="button" class="btn btn-ghost sm" data-move-prod="${p.id}" data-dir="-1" ${idx === 0 ? 'disabled' : ''}>↑</button>
            <button type="button" class="btn btn-ghost sm" data-move-prod="${p.id}" data-dir="1" ${idx === list.length - 1 ? 'disabled' : ''}>↓</button>
            <button type="button" class="btn btn-primary sm" data-edit-prod="${p.id}">Edit</button>
            <button type="button" class="btn btn-ghost sm" data-del-prod="${p.id}">Delete</button>
          </div>
        </div>
      </div>`).join('');
  }

  $('#toggleNewProdBtn').addEventListener('click', () => {
    const f = $('#newProdForm');
    f.reset(); f.id.value = ''; f.is_active.value = '1';
    f.hidden = !f.hidden;
  });
  $('#cancelProdEdit').addEventListener('click', () => { $('#newProdForm').hidden = true; });
  $('#seedDbBtn').addEventListener('click', async () => {
    try {
      const res = await api('/admin/seed-products', 'POST', { products: DEFAULT_PRODUCTS }, adminToken);
      toast(res.seeded ? `Synced ${res.seeded} products to DB!` : (res.message || 'Already synced'));
      await syncProductsFromServer();
      loadAdminDashboard();
    } catch {
      toast('Using local catalog (D1 not bound yet).');
    }
  });

  $('#adminProductsList').addEventListener('click', async e => {
    const mv = e.target.closest('[data-move-prod]');
    if (mv) {
      const id = +mv.dataset.moveProd, dir = +mv.dataset.dir;
      const idx = adminData.products.findIndex(p => p.id === id);
      const swap = idx + dir;
      if (idx < 0 || swap < 0 || swap >= adminData.products.length) return;
      [adminData.products[idx], adminData.products[swap]] = [adminData.products[swap], adminData.products[idx]];
      const ids = adminData.products.map(p => p.id);
      try {
        await api('/admin/products/reorder', 'POST', { ids }, adminToken);
      } catch {
        const db = getLocalDb();
        db.products = adminData.products.map((p, i) => ({ ...p, sort_order: i + 1 }));
        saveLocalDb(db);
      }
      toast('Product order updated');
      await syncProductsFromServer();
      renderAdminProducts();
      return;
    }
    const ed = e.target.closest('[data-edit-prod]');
    if (ed) {
      const p = adminData.products.find(x => x.id === +ed.dataset.editProd);
      if (!p) return;
      const f = $('#newProdForm');
      f.hidden = false;
      f.id.value = p.id;
      f.name.value = p.name;
      f.cat.value = p.cat;
      f.size.value = p.size || 'Standard';
      f.price.value = p.price;
      f.mrp.value = p.mrp;
      f.badge.value = p.badge || '';
      f.is_active.value = p.is_active === false ? '0' : '1';
      f.desc.value = p.desc || '';
      f.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      return;
    }
    const del = e.target.closest('[data-del-prod]');
    if (del) {
      const id = +del.dataset.delProd;
      if (!confirm('Delete this product?')) return;
      try {
        await api(`/admin/products/${id}`, 'DELETE', null, adminToken);
      } catch {
        const db = getLocalDb();
        db.products = db.products.filter(x => x.id !== id);
        saveLocalDb(db);
      }
      toast('Product deleted');
      await syncProductsFromServer();
      loadAdminDashboard();
    }
  });

  $('#newProdForm').addEventListener('submit', async e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target).entries());
    const payload = {
      name: f.name.trim(), cat: f.cat.trim(), size: f.size.trim(),
      price: Number(f.price), mrp: Number(f.mrp), badge: f.badge.trim(),
      desc: f.desc.trim(), is_active: f.is_active === '1'
    };
    try {
      if (f.id) await api(`/admin/products/${f.id}`, 'PUT', payload, adminToken);
      else await api('/admin/products', 'POST', payload, adminToken);
    } catch {
      const db = getLocalDb();
      if (f.id) {
        const p = db.products.find(x => x.id === +f.id);
        if (p) Object.assign(p, payload);
      } else {
        const nextId = Math.max(0, ...db.products.map(x => x.id)) + 1;
        db.products.push({ id: nextId, sort_order: db.products.length + 1, ...payload, imgs: ['media/logo.jpeg', 'media/logo.jpeg'] });
      }
      saveLocalDb(db);
    }
    toast('Product saved!');
    e.target.hidden = true;
    await syncProductsFromServer();
    loadAdminDashboard();
  });

  function renderAdminCustomers() {
    const reqBox = $('#adminResetReqs');
    const pending = adminData.resetRequests.filter(r => r.status === 'Pending');
    reqBox.innerHTML = pending.length
      ? `<div class="admin-card"><h4>Pending PIN Reset Requests</h4>${pending.map(r =>
        `<div class="small">📱 <b>${esc(r.user_phone)}</b> • ${esc(r.email || 'No email')}</div>`
      ).join('')}</div>`
      : '';

    const cq = ($('#adminCustSearch')?.value || '').trim().toLowerCase();
    const custList = adminData.users.filter(u =>
      !cq || (u.name || '').toLowerCase().includes(cq) || (u.phone || '').includes(cq)
    );

    $('#adminCustomersList').innerHTML = custList.length
      ? custList.map(u => {
        const sentCount = adminData.userGifts.filter(g => g.user_phone === u.phone).length;
        const unlocked = Math.floor((u.order_count || 0) / 3);
        const isElig = unlocked > sentCount;
        return `<div class="admin-card">
            <div class="admin-row">
              <div>
                <b>${esc(u.name || 'Guest')}</b> • <a href="tel:+91${esc(u.phone)}">+91 ${esc(u.phone)}</a>
                <div class="small muted">Orders: <b>${u.order_count || 0}</b> • Gifts Sent: <b>${sentCount}</b> ${isElig ? '<span class="pill-eligible">🎁 Gift Eligible!</span>' : ''}</div>
                <div class="small muted">🎂 Birthday: ${esc(u.birthday || '—')} • 💍 Wedding: ${esc(u.wedding_date || '—')}</div>
              </div>
            </div>
            <div class="admin-actions">
              <input type="date" class="admin-inline-input" value="${esc(u.birthday || '')}" data-u-bday="${esc(u.phone)}" title="Birthday">
              <input type="date" class="admin-inline-input" value="${esc(u.wedding_date || '')}" data-u-wed="${esc(u.phone)}" title="Wedding Date">
              <button type="button" class="btn btn-ghost sm" data-save-dates="${esc(u.phone)}">Save Dates</button>
              <input type="text" inputmode="numeric" maxlength="6" class="admin-inline-input" placeholder="New 4-6 PIN" data-pin-val="${esc(u.phone)}">
              <button type="button" class="btn btn-primary sm" data-reset-pin="${esc(u.phone)}">Reset PIN</button>
              ${isElig ? `<button type="button" class="btn btn-gold sm" data-quick-gift="${esc(u.phone)}">🎁 Send Gift</button>` : ''}
              <button type="button" class="btn btn-ghost sm" data-del-cust="${esc(u.phone)}">Delete</button>
            </div>
          </div>`;
      }).join('')
      : '<p class="muted">No customers recorded yet.</p>';
  }

  $('#adminCustomersList').addEventListener('click', async e => {
    const quickGift = e.target.closest('[data-quick-gift]');
    if (quickGift) {
      const phone = quickGift.dataset.quickGift;
      $$('[data-admin-tab]').forEach(b => b.classList.toggle('active', b.dataset.adminTab === 'gifts'));
      $('#adminOrdersTab').hidden = true;
      $('#adminProductsTab').hidden = true;
      $('#adminCustomersTab').hidden = true;
      $('#adminGiftsTab').hidden = false;
      $('#giftUserSelect').value = phone;
      return;
    }

    const saveDatesBtn = e.target.closest('[data-save-dates]');
    if (saveDatesBtn) {
      const phone = saveDatesBtn.dataset.saveDates;
      const birthday = $(`[data-u-bday="${phone}"]`).value;
      const wedding_date = $(`[data-u-wed="${phone}"]`).value;
      const u = adminData.users.find(x => x.phone === phone) || {};
      try {
        await api(`/admin/users/${phone}`, 'PUT', { ...u, birthday, wedding_date }, adminToken);
      } catch {
        const db = getLocalDb();
        const lu = db.users.find(x => x.phone === phone);
        if (lu) { lu.birthday = birthday; lu.wedding_date = wedding_date; saveLocalDb(db); }
      }
      toast('Dates updated!');
      loadAdminDashboard();
      return;
    }

    const resetBtn = e.target.closest('[data-reset-pin]');
    if (resetBtn) {
      const phone = resetBtn.dataset.resetPin;
      const pin = $(`[data-pin-val="${phone}"]`).value.trim();
      if (!/^\d{4,6}$/.test(pin)) { toast('Enter a 4 to 6 digit PIN'); return; }
      try {
        await api(`/admin/users/${phone}/reset-pin`, 'POST', { pin }, adminToken);
      } catch {
        const db = getLocalDb();
        const lu = db.users.find(x => x.phone === phone);
        if (lu) { lu.pin = pin; lu.registered = true; }
        db.resetRequests.forEach(r => { if (r.user_phone === phone) r.status = 'Resolved'; });
        saveLocalDb(db);
      }
      toast(`PIN reset for ${phone}`);
      loadAdminDashboard();
      return;
    }

    const delCust = e.target.closest('[data-del-cust]');
    if (delCust) {
      const phone = delCust.dataset.delCust;
      if (!confirm(`Delete customer +91 ${phone}?`)) return;
      try {
        await api(`/admin/users/${phone}`, 'DELETE', null, adminToken);
      } catch {
        const db = getLocalDb();
        db.users = db.users.filter(x => x.phone !== phone);
        db.resetRequests = db.resetRequests.filter(x => x.user_phone !== phone);
        db.userGifts = db.userGifts.filter(x => x.user_phone !== phone);
        saveLocalDb(db);
      }
      toast(`Customer ${phone} deleted`);
      loadAdminDashboard();
    }
  });

  function renderAdminGifts() {
    const uSel = $('#giftUserSelect');
    uSel.innerHTML = adminData.users.length
      ? adminData.users.map(u => {
        const sent = adminData.userGifts.filter(g => g.user_phone === u.phone).length;
        const elig = Math.floor((u.order_count || 0) / 3) > sent;
        return `<option value="${esc(u.phone)}">${esc(u.name || 'Customer')} (${esc(u.phone)}) – ${u.order_count || 0} orders${elig ? ' ★ ELIGIBLE' : ''}</option>`;
      }).join('')
      : '<option value="">No customers yet</option>';

    const cSel = $('#giftCardSelect');
    cSel.innerHTML = adminData.giftCards.map(g =>
      `<option value="${g.id}" data-title="${esc(g.title)}">${esc(g.title)}</option>`
    ).join('');

    $('#adminGiftCardsList').innerHTML = adminData.giftCards.length
      ? `<h4 style="margin:4px 0 6px;font-size:14px">Default Gift Cards</h4>` + adminData.giftCards.map(g => `
        <div class="admin-card">
          <div class="admin-row">
            <div>
              <b>🎁 ${esc(g.title)}</b>
              <div class="small muted">${esc(g.description || '')}</div>
            </div>
            <button type="button" class="btn btn-ghost sm" data-del-giftcard="${g.id}">Delete</button>
          </div>
        </div>`).join('')
      : '';

    $('#adminGiftHistory').innerHTML = adminData.userGifts.length
      ? `<h4 style="margin:4px 0 6px;font-size:14px">Sent Customer Gift Vouchers</h4>` + adminData.userGifts.map(g => `<div class="admin-card">
          <div class="admin-row">
            <div><b>🎁 ${esc(g.gift_title)}</b> → <span>+91 ${esc(g.user_phone)}</span></div>
            <span class="${g.is_scratched ? 'pill-eligible' : 'pill-warn'}">${g.is_scratched ? 'Scratched ✓' : 'Unscratched'}</span>
          </div>
          <div class="admin-row">
            <div class="small muted">Voucher: <b>${esc(g.voucher_code || 'AARA-GIFT')}</b> • ${esc(g.gift_note)}</div>
            <button type="button" class="btn btn-ghost sm" data-del-usergift="${g.id}">Delete</button>
          </div>
        </div>`).join('')
      : '<p class="muted">No gifts sent yet.</p>';
  }

  $('#adminGiftsTab').addEventListener('click', async e => {
    const delCard = e.target.closest('[data-del-giftcard]');
    if (delCard) {
      const id = +delCard.dataset.delGiftcard;
      if (!confirm('Delete this default gift card?')) return;
      try {
        await api(`/admin/gift-cards/${id}`, 'DELETE', null, adminToken);
      } catch {
        const db = getLocalDb();
        db.giftCards = db.giftCards.filter(x => x.id !== id);
        saveLocalDb(db);
      }
      toast('Gift card deleted');
      loadAdminDashboard();
      return;
    }
    const delSent = e.target.closest('[data-del-usergift]');
    if (delSent) {
      const id = +delSent.dataset.delUsergift;
      if (!confirm('Delete this sent gift voucher?')) return;
      try {
        await api(`/admin/user-gifts/${id}`, 'DELETE', null, adminToken);
      } catch {
        const db = getLocalDb();
        db.userGifts = db.userGifts.filter(x => x.id !== id);
        saveLocalDb(db);
      }
      toast('Sent gift voucher deleted');
      loadAdminDashboard();
    }
  });

  $('#newGiftCardForm').addEventListener('submit', async e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target).entries());
    try {
      await api('/admin/gift-cards', 'POST', f, adminToken);
    } catch {
      const db = getLocalDb();
      db.giftCards.unshift({ id: Date.now(), title: f.title.trim(), description: f.description.trim(), img: f.img.trim() });
      saveLocalDb(db);
    }
    toast('Default gift card created!');
    e.target.reset();
    loadAdminDashboard();
  });

  $('#sendGiftForm').addEventListener('submit', async e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target).entries());
    if (!f.user_phone) { toast('Select a customer'); return; }
    const card = adminData.giftCards.find(c => String(c.id) === String(f.gift_card_id));
    const u = adminData.users.find(x => x.phone === f.user_phone);
    const voucherCode = `AARA-GIFT-${Math.floor(1000 + Math.random() * 9000)}`;
    const payload = {
      user_phone: f.user_phone,
      gift_card_id: card?.id || null,
      gift_title: card?.title || 'Unique Loyalty Gift',
      gift_note: f.gift_note,
      voucher_code: voucherCode,
      milestone_order: Math.max(3, u?.order_count || 3)
    };
    try {
      await api('/admin/send-gift', 'POST', payload, adminToken);
    } catch {
      const db = getLocalDb();
      db.userGifts.unshift({ id: Date.now(), ...payload, is_scratched: 0, status: 'Sent', created_at: new Date().toISOString() });
      saveLocalDb(db);
    }
    toast(`Gift sent to ${f.user_phone}!`);
    const waUrl = `https://wa.me/91${f.user_phone}?text=${encodeURIComponent(`🎉 Hi ${u?.name || 'there'}! You've unlocked a *Scratch & Win Gift Card* from *${CFG.brand}*!\n\nOpen *My Account* on our website to scratch & reveal your gift voucher! (T&C apply)`)}`;
    window.open(waUrl, '_blank', 'noopener');
    loadAdminDashboard();
  });

  /* ---------- Scratch Card Engine ---------- */
  async function markGiftScratched(giftId) {
    try {
      await api('/user/scratch-gift', 'POST', { id: giftId }, userToken);
    } catch {
      const db = getLocalDb();
      const g = db.userGifts.find(x => String(x.id) === String(giftId));
      if (g) { g.is_scratched = 1; g.status = 'Scratched'; saveLocalDb(db); }
    }
  }

  function revealScratchCanvas(canvas, giftId) {
    if (canvas.classList.contains('done')) return;
    canvas.classList.add('done');
    const card = canvas.closest('.scratch-card');
    const btn = card?.querySelector('[data-reveal-gift]');
    if (btn) btn.outerHTML = '<span class="pill-eligible">Revealed ✓</span>';
    markGiftScratched(giftId);
    toast('🎉 Gift voucher revealed!');
  }

  function initScratchCards() {
    $$('.scratch-canvas').forEach(canvas => {
      const box = canvas.parentElement;
      const w = Math.max(box.offsetWidth, 240);
      const h = Math.max(box.offsetHeight, 120);
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#D4B475');
      grad.addColorStop(0.5, '#B99655');
      grad.addColorStop(1, '#8B364F');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = '#FFFDF9';
      ctx.font = 'bold 14px Poppins, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🎁 SCRATCH HERE TO REVEAL', w / 2, h / 2 - 4);
      ctx.font = '11px Poppins, sans-serif';
      ctx.fillText('Your 3-Order Loyalty Gift Voucher', w / 2, h / 2 + 16);

      let scratching = false;
      let strokes = 0;
      const scratchAt = (clientX, clientY) => {
        const rect = canvas.getBoundingClientRect();
        const x = (clientX - rect.left) * (canvas.width / rect.width);
        const y = (clientY - rect.top) * (canvas.height / rect.height);
        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        ctx.arc(x, y, 22, 0, Math.PI * 2);
        ctx.fill();
        strokes++;
        if (strokes > 16) revealScratchCanvas(canvas, canvas.dataset.scratch);
      };

      canvas.addEventListener('mousedown', e => { scratching = true; scratchAt(e.clientX, e.clientY); });
      canvas.addEventListener('mousemove', e => { if (scratching) scratchAt(e.clientX, e.clientY); });
      window.addEventListener('mouseup', () => { scratching = false; });
      canvas.addEventListener('touchstart', e => { scratching = true; scratchAt(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
      canvas.addEventListener('touchmove', e => { if (scratching) scratchAt(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
      canvas.addEventListener('touchend', () => { scratching = false; });
    });
  }

  $('#uGiftsList').addEventListener('click', e => {
    const btn = e.target.closest('[data-reveal-gift]');
    if (!btn) return;
    const id = btn.dataset.revealGift;
    const canvas = $(`.scratch-canvas[data-scratch="${id}"]`);
    if (canvas) revealScratchCanvas(canvas, id);
  });

  /* ---------- Invoice Viewer & WhatsApp Sender ---------- */
  function invoiceWaText(o) {
    const phone = o.user_phone || o.customer?.phone || '';
    const name = o.customer_name || o.customer?.name || '';
    const addr = o.address || o.customer?.address || '';
    const city = o.city || o.customer?.city || '';
    const pin = o.pincode || o.customer?.pincode || '';
    const sub = o.subtotal ?? o.sub ?? o.total;
    const disc = o.discount ?? o.disc ?? 0;
    const ship = o.shipping ?? o.ship ?? 0;
    const lines = [
      `*INVOICE – ${CFG.brand}*`,
      `Invoice / Order ID: *${o.id}*`,
      `Date: ${new Date(o.created_at || o.date).toLocaleString('en-IN')}`,
      `Status: ${o.status}`,
      '------------------------',
      `Billed To: *${name}* (+91 ${phone})`,
      `Address: ${addr}, ${city} - ${pin}`,
      '------------------------',
      '*Items:*',
      ...(o.items || []).map((i, idx) => `${idx + 1}. ${i.name} × ${i.qty} = ${money(i.price * i.qty)}`),
      '------------------------',
      `Subtotal: ${money(sub)}`
    ];
    if (disc) lines.push(`Discount: -${money(disc)}`);
    lines.push(`Delivery: ${ship ? money(ship) : 'FREE'}`);
    lines.push(`*Total Amount: ${money(o.total)}*`);
    lines.push(`Payment: ${o.payment}`);
    lines.push('');
    lines.push(`Thank you for shopping with ${CFG.brand}, Nungambakkam, Chennai!`);
    return lines.join('\n');
  }

  function openInvoice(orderId) {
    const allOrders = [...(adminData.orders || []), ...(orders || []), ...(getLocalDb().orders || [])];
    const o = allOrders.find(x => x.id === orderId);
    if (!o) { toast('Order not found'); return; }

    const phone = o.user_phone || o.customer?.phone || '';
    const name = o.customer_name || o.customer?.name || '';
    const addr = o.address || o.customer?.address || '';
    const city = o.city || o.customer?.city || '';
    const pin = o.pincode || o.customer?.pincode || '';
    const sub = o.subtotal ?? o.sub ?? o.total;
    const disc = o.discount ?? o.disc ?? 0;
    const ship = o.shipping ?? o.ship ?? 0;

    $('#invoiceSheet').innerHTML = `
      <div class="inv-head">
        <div class="inv-brand">
          <img src="media/logo.jpeg" alt="Aara Giftz">
          <div><b>${CFG.brand}</b><div class="small muted">Nungambakkam, Chennai • +91 94888 37140</div></div>
        </div>
        <div>
          <div><b>#${esc(o.id)}</b></div>
          <div class="small muted">${new Date(o.created_at || o.date).toLocaleDateString('en-IN', { dateStyle: 'medium' })}</div>
          <span class="status">${esc(o.status)}</span>
        </div>
      </div>
      <div class="small">
        <b>Billed To:</b> ${esc(name)} (+91 ${esc(phone)})<br>
        <b>Address:</b> ${esc(addr)}, ${esc(city)} – ${esc(pin)}<br>
        <b>Payment:</b> ${esc(o.payment)}
      </div>
      <table class="inv-table">
        <thead><tr><th>Item</th><th>Qty</th><th>Price</th><th>Total</th></tr></thead>
        <tbody>
          ${(o.items || []).map(i => `<tr><td>${esc(i.name)}</td><td>${i.qty}</td><td>${money(i.price)}</td><td>${money(i.price * i.qty)}</td></tr>`).join('')}
        </tbody>
      </table>
      <div class="inv-totals">
        <div><span>Subtotal</span><span>${money(sub)}</span></div>
        ${disc ? `<div><span>Discount</span><span>-${money(disc)}</span></div>` : ''}
        <div><span>Delivery</span><span>${ship ? money(ship) : 'FREE'}</span></div>
        <div class="inv-grand"><span>Final Amount</span><span>${money(o.total)}</span></div>
      </div>
      <p class="small muted" style="margin-top:10px">Note: No return or exchange on handcrafted &amp; custom-made gifts. For transit damage, share an unboxing video within 24 hours on WhatsApp.</p>
    `;

    $('#sendInvoiceWaBtn').href = `https://wa.me/91${phone}?text=${encodeURIComponent(invoiceWaText(o))}`;
    openPanel('invoiceModal');
  }

  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-view-invoice]');
    if (btn) openInvoice(btn.dataset.viewInvoice);
  });
  $('#printInvoiceBtn').addEventListener('click', () => window.print());

  /* ---------- Customer Reviews Carousel (10 Reviews) ---------- */
  const REVIEWS = [
    { name: 'Priya Dharshini', city: 'Nungambakkam, Chennai', text: 'Ordered the Big Tulip Pipe Cleaner Bouquet for my sister’s birthday. The wrapping and quality were beyond expectations!' },
    { name: 'Karthik Raj', city: 'Coimbatore', text: 'Safe shipping all the way to Coimbatore! My Ferrero Rocher bouquet arrived in perfect condition without a single dent.' },
    { name: 'Divya Bharathi', city: 'Anna Nagar, Chennai', text: 'Loved the Polaroids and Mini Frame combo. The antique gold touch and gift wrap made it feel truly luxury.' },
    { name: 'Sneha Krishnan', city: 'Madurai', text: 'Completed my 3rd order and scratched my loyalty gift card in the dashboard — got a cute free pipe cleaner rose!' },
    { name: 'Aravind Kumar', city: 'Trichy', text: 'Quick WhatsApp confirmation and very helpful customisation for our anniversary hamper. 10/10 service!' },
    { name: 'Meenakshi Sundaram', city: 'Velachery, Chennai', text: 'Ordered 15 mini bouquets for a bridal shower return gift. Every single piece was neat, fresh-looking, and on time.' },
    { name: 'Harini Venkatesh', city: 'Salem', text: 'The Korean Rose Bouquet looks straight out of a boutique! My best friend absolutely loved the personalised note.' },
    { name: 'Vigneshwaran S.', city: 'T. Nagar, Chennai', text: 'Ordered a Money Bouquet for my brother’s graduation. Super clean folding and classy cream-gold wrapping.' },
    { name: 'Keerthana Devi', city: 'Erode', text: 'The Skincare Bouquet and Pipe Cleaner Sunflower Pot are adorable! Great packaging for Tamil Nadu courier.' },
    { name: 'Nandhini Balasubramanian', city: 'Adyar, Chennai', text: 'My go-to gift studio in Chennai now. Easy checkout, clear invoice on WhatsApp, and thoughtful craftsmanship.' }
  ];

  (function initReviews() {
    const track = $('#revTrack'), dots = $('#revDots'), viewport = $('#revViewport');
    if (!track || !dots || !viewport) return;

    track.innerHTML = REVIEWS.map(r => `
      <article class="rev-card">
        <div class="rev-inner">
          <div class="rev-stars" aria-label="5 out of 5 stars">★★★★★</div>
          <p class="rev-text">“${esc(r.text)}”</p>
          <div class="rev-author">
            <div class="rev-avatar">${esc(r.name[0])}</div>
            <div><b>${esc(r.name)}</b><span>${esc(r.city)}</span></div>
          </div>
        </div>
      </article>`).join('');

    let idx = 0, timer = null;
    const perView = () => (innerWidth >= 900 ? 3 : innerWidth >= 640 ? 2 : 1);
    const maxIdx = () => Math.max(0, REVIEWS.length - perView());

    function renderDots() {
      const count = maxIdx() + 1;
      dots.innerHTML = Array.from({ length: count }, (_, i) =>
        `<button type="button" class="${i === idx ? 'on' : ''}" data-rev-dot="${i}" aria-label="Review slide ${i + 1}"></button>`
      ).join('');
    }
    function go(n) {
      const m = maxIdx();
      idx = n < 0 ? m : (n > m ? 0 : n);
      track.style.transform = `translateX(-${idx * (100 / perView())}%)`;
      $$('button', dots).forEach((b, i) => b.classList.toggle('on', i === idx));
    }
    function startAuto() {
      stopAuto();
      timer = setInterval(() => go(idx + 1), 4000);
    }
    function stopAuto() { if (timer) { clearInterval(timer); timer = null; } }

    $('#revPrev').addEventListener('click', () => { go(idx - 1); startAuto(); });
    $('#revNext').addEventListener('click', () => { go(idx + 1); startAuto(); });
    dots.addEventListener('click', e => {
      const b = e.target.closest('[data-rev-dot]');
      if (b) { go(+b.dataset.revDot); startAuto(); }
    });
    viewport.addEventListener('mouseenter', stopAuto);
    viewport.addEventListener('mouseleave', startAuto);
    viewport.addEventListener('touchstart', stopAuto, { passive: true });
    viewport.addEventListener('touchend', startAuto, { passive: true });
    addEventListener('resize', () => { renderDots(); go(Math.min(idx, maxIdx())); });

    renderDots();
    go(0);
    startAuto();
  })();

  /* ---------- Init ---------- */
  $('#year').textContent = new Date().getFullYear();
  renderProducts(); renderCart(); updateBadges();
  syncProductsFromServer();
})();
