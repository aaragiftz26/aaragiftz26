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
      AARA10:    { type: 'percent', value: 10, min: 0,    cap: 300, text: '10% off (max ₹300)' },
      WELCOME50: { type: 'flat',    value: 50, min: 499,            text: '₹50 off' },
      FESTIVE15: { type: 'percent', value: 15, min: 1500, cap: 600, text: '15% off (max ₹600)' }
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

  const PRODUCTS = [
    // --- Pipe Cleaners: Flowers & Bouquets (Page 4) ---
    P(1,  'Pipe Cleaner Single Tulip',         'Pipe Cleaners', 49,  79,  'tulip,flower',      'pink,tulip',      'Single Stem (30 cm)', 'Handcrafted fuzzy pipe cleaner tulip stem. Available as a single stem or wrapped mini bouquet.', 'Popular', [
      V('Without Bouquet', 49, 79, 'Single Stem (30 cm)'),
      V('With Bouquet Wrap', 89, 129, 'Single Stem Bouquet')
    ]),
    P(2,  'Big Bouquet Tulip Flower',          'Pipe Cleaners', 399, 499, 'tulip,bouquet',     'flower,bouquet',  'Large (7–9 Stems)', 'Lush handmade pipe cleaner tulip bouquet wrapped in premium Korean-style paper and ribbon.', 'Bestseller'),
    P(3,  'Pipe Cleaner Rose',                 'Pipe Cleaners', 79,  119, 'red,rose',          'rose,flower',     'Single Stem (30 cm)', 'Everlasting handcrafted pipe cleaner rose that never wilts.', '', [
      V('Without Bouquet', 79, 119, 'Single Stem (30 cm)'),
      V('With Bouquet Wrap', 99, 149, 'Single Rose Bouquet')
    ]),
    P(4,  'Pipe Cleaner Sunflower',            'Pipe Cleaners', 129, 179, 'sunflower',         'sunflower,gift',  'Single Stem (32 cm)', 'Bright handcrafted pipe cleaner sunflower with layered petals and leaf stem.', '', [
      V('Without Bouquet', 129, 179, 'Single Stem (32 cm)'),
      V('With Bouquet Wrap', 199, 269, 'Wrapped Bouquet')
    ]),
    P(5,  'Pipe Cleaner Sunflower Pot',        'Pipe Cleaners', 199, 279, 'sunflower,pot',     'potted,flower',   'Mini Pot (18 cm)', 'Cute desk-friendly potted pipe cleaner sunflower for study tables and gifting.'),
    P(6,  'Mixed Mini Flower Bouquet',         'Pipe Cleaners', 249, 349, 'mini,bouquet',      'pastel,flowers',  'Mini (5 Stems)', 'Charming pastel mix of handcrafted pipe cleaner blooms in gift wrap.'),
    P(7,  'Mixed Flower Large Bouquet',        'Pipe Cleaners', 599, 799, 'flower,bouquet',    'floral,wrap',     'Large (12+ Stems)', 'Grand assorted pipe cleaner floral bouquet with filler leaves and satin bow.', 'Bestseller'),
    P(8,  'Pipe Cleaner Teddy',                'Pipe Cleaners', 149, 199, 'teddy,bear',        'cute,plush',      'Mini (12 cm)', 'Adorable handmade fuzzy pipe cleaner teddy bear keepsake.'),
    P(9,  'Pipe Cleaner Butterfly',            'Pipe Cleaners', 49,  79,  'butterfly,craft',   'butterfly,pink',  'Mini (8 cm)', 'Delicate handcrafted pipe cleaner butterfly topper for bouquets or decor.'),
    P(10, 'Pipe Cleaner Bunny',                'Pipe Cleaners', 99,  139, 'bunny,craft',       'rabbit,cute',     'Mini (10 cm)', 'Sweet handmade pipe cleaner bunny charm/figurine.'),
    P(11, 'Pipe Cleaner Cute Cats',            'Pipe Cleaners', 149, 199, 'cat,craft',         'kitten,cute',     'Mini (11 cm)', 'Playful handcrafted pipe cleaner kitty figurine for cat lovers.'),
    P(12, 'Pipe Cleaner Flower Ring',          'Pipe Cleaners', 49,  79,  'flower,ring',       'floral,ring',     'Adjustable', 'Cute wearable handcrafted pipe cleaner flower ring.'),

    // --- Frames, Polaroids & Hampers (Page 2) ---
    P(13, 'Polaroids (Set of 8)',              'Frames & Polaroids', 149, 199, 'polaroid,photos',   'photo,prints',    '8 Prints (3×4 in)', '8 glossy custom photo polaroids with your favourite memories and optional captions.', 'Popular'),
    P(14, 'Mini Photo Frame',                  'Frames & Polaroids', 99,  149, 'mini,frame',        'photo,frame',     '4×4 in', 'Compact tabletop photo frame customised with your photo.'),
    P(15, 'A4 Photo Frame',                    'Frames & Polaroids', 299, 399, 'photo,frame',       'wall,frame',      'A4 (21×30 cm)', 'Classic A4 personalised photo frame for wall or desk display.'),
    P(16, 'Gift Hamper',                       'Hampers',            199, 299, 'gift,hamper',       'gift,box',        'Mini to Luxury', 'Curated Aara Giftz hamper packed with goodies, ribbon, and a custom message card.', 'Bestseller', [
      V('Mini Hamper', 199, 299, 'Mini Box'),
      V('Classic Hamper', 499, 649, 'Medium Box'),
      V('Premium Hamper', 999, 1299, 'Large Box'),
      V('Luxury Hamper', 1999, 2499, 'Grand Box')
    ]),
    P(17, 'Mixed Accessories Hamper',          'Hampers',            499, 649, 'accessories,gift',  'hair,clips',      'Medium Box', 'Curated box of trendy hair clips, scrunchies, keychains, and cute accessories.'),

    // --- Curated & Custom Bouquets (Page 1 & 3) ---
    P(18, 'Mini Bouquet',                      'Bouquets', 199,  279, 'mini,bouquet',      'gift,bouquet',    'Mini (25 cm)', 'Petite gift bouquet ideal for quick surprises and return gifts.'),
    P(19, 'Regular Bouquet',                   'Bouquets', 399,  499, 'gift,bouquet',      'flower,wrap',     'Regular (35 cm)', 'Balanced signature bouquet with layered wrapping and satin ribbon.'),
    P(20, 'Premium Bouquet',                   'Bouquets', 699,  899, 'luxury,bouquet',    'rose,bouquet',    'Premium (45 cm)', 'Full-bodied premium bouquet crafted for birthdays and anniversaries.', 'Popular'),
    P(21, 'Luxury Bouquet',                    'Bouquets', 999,  1299,'luxury,flowers',    'roses,gift',      'Luxury (55 cm)', 'Statement luxury bouquet with rich floral & keepsake styling.'),
    P(22, 'Customized Bouquet',                'Bouquets', 1299, 1599,'custom,bouquet',    'gift,hamper',     'Custom (55+ cm)', 'Fully tailored bouquet designed around your theme, colours, and add-ons.'),
    P(23, 'Snacks Bouquet',                    'Bouquets', 399,  499, 'snacks,gift',       'chocolate,snacks','Regular / Large', 'Fun bouquet packed with favourite crispy snacks and treats.', '', [
      V('Regular', 399, 499, 'Regular (6–8 items)'),
      V('Medium', 599, 749, 'Medium (10–12 items)'),
      V('Large', 799, 999, 'Large (15+ items)')
    ]),
    P(24, 'Kinder Joy Bouquet',                'Bouquets', 399,  499, 'candy,gift',        'chocolate,gift',  'Regular / Large', 'Playful Kinder Joy bouquet loved by kids and sweet-tooths alike.', 'New', [
      V('Regular (4 pcs)', 399, 499, 'Regular'),
      V('Large (8+ pcs)', 799, 999, 'Large')
    ]),
    P(25, 'Chocolate + Rose Bouquet',          'Bouquets', 599,  749, 'chocolate,rose',    'roses,chocolate', 'Medium / Large', 'Romantic pairing of rich chocolates and everlasting roses.', 'Bestseller', [
      V('Medium', 599, 749, 'Medium'),
      V('Large', 999, 1249, 'Large')
    ]),
    P(26, 'Mini Teddy Bouquet',                'Bouquets', 499,  649, 'teddy,bouquet',     'teddy,roses',     'Medium / Large', 'Cute mini teddy nestled in floral wrapping with ribbon.', '', [
      V('Medium', 499, 649, 'Medium'),
      V('Large', 799, 999, 'Large')
    ]),
    P(27, 'Money Bouquet',                     'Bouquets', 499,  649, 'gift,bouquet',      'ribbon,gift',     'Making Charge + Cash', 'Elegant folded currency bouquet (₹499 making charge + your chosen cash value confirmed on WhatsApp).'),
    P(28, 'Makeup Bouquet',                    'Bouquets', 599,  749, 'makeup,gift',       'cosmetics,gift',  'Regular / Luxury', 'Glamorous bouquet curated with beauty & makeup essentials.', '', [
      V('Regular', 599, 749, 'Regular'),
      V('Premium', 999, 1249, 'Premium'),
      V('Luxury', 1499, 1899, 'Luxury')
    ]),
    P(29, 'Skincare Bouquet',                  'Bouquets', 599,  749, 'skincare,gift',     'spa,gift',        'Regular / Luxury', 'Pampering self-care bouquet with sheet masks, lip balm, and skincare treats.', '', [
      V('Regular', 599, 749, 'Regular'),
      V('Premium', 999, 1249, 'Premium'),
      V('Luxury', 1499, 1899, 'Luxury')
    ]),
    P(30, 'Accessories Bouquet',               'Bouquets', 299,  399, 'hair,accessories',  'jewelry,gift',    'Mini / Large', 'Trendy bouquet filled with clips, scrunchies, and everyday accessories.', '', [
      V('Mini', 299, 399, 'Mini'),
      V('Large', 699, 899, 'Large')
    ]),
    P(31, 'Memory Photo Bouquet',              'Bouquets', 399,  499, 'photo,gift',        'polaroid,gift',   'Regular / Large', 'Heartfelt bouquet featuring your printed memories and fairy-style wrap.', '', [
      V('Regular', 399, 499, 'Regular'),
      V('Large', 799, 999, 'Large')
    ]),
    P(32, 'Special Combo Gift Bouquet',        'Bouquets', 699,  899, 'combo,gift',        'gift,bouquet',    'Combo Size', 'All-in-one combo bouquet blending chocolates, flowers, and a cute keepsake.'),
    P(33, 'Korean Rose Bouquet',               'Bouquets', 399,  499, 'rose,bouquet',      'korean,flowers',  'Regular / Large', 'Aesthetic Korean-style matte-wrapped rose bouquet.', 'Popular', [
      V('Regular', 399, 499, 'Regular'),
      V('Large', 799, 999, 'Large')
    ]),
    P(34, 'Sunflower Bouquet',                 'Bouquets', 599,  749, 'sunflower,bouquet', 'sunflower,wrap',  'Standard (40 cm)', 'Cheerful golden sunflower bouquet wrapped in warm neutral paper.'),

    // --- Chocolate Bouquets (Page 3) ---
    P(35, 'Ferrero Rocher Bouquet',            'Chocolate Bouquets', 499, 649, 'chocolate,gold',   'truffle,gift',   'Regular / Grand', 'Luxurious Ferrero Rocher chocolate bouquet with golden accents.', 'Bestseller', [
      V('Regular', 499, 649, 'Regular'),
      V('Grand', 999, 1299, 'Grand')
    ]),
    P(36, 'Dairy Milk Bouquet',                'Chocolate Bouquets', 299, 399, 'chocolate,bar',    'milk,chocolate', 'Mini / Large', 'Classic Cadbury Dairy Milk bouquet wrapped with purple & gold ribbon.', '', [
      V('Mini', 299, 399, 'Mini'),
      V('Large', 699, 899, 'Large')
    ]),
    P(37, 'KitKat Bouquet',                    'Chocolate Bouquets', 299, 399, 'chocolate,wafer',  'candy,bar',      'Mini / Large', 'Crispy KitKat chocolate bouquet for break-time smiles.', '', [
      V('Mini', 299, 399, 'Mini'),
      V('Large', 599, 749, 'Large')
    ]),

    // --- Accessories & Decor (Page 3) ---
    P(38, 'Cute Hair Clips',                   'Accessories & Decor', 49,  79,  'hair,clip',       'hair,accessories','Set / Single', 'Aesthetic pastel & pearl hair clips for everyday styling.'),
    P(39, 'Key Chains',                        'Accessories & Decor', 49,  79,  'keychain',        'keyring,gift',    'Standard', 'Cute bag & key charm keychains for gifting and return favours.'),
    P(40, 'Photo Frame Decoration',            'Accessories & Decor', 149, 199, 'photo,frame',     'decor,frame',     'Mini / A4', 'Custom decorated photo frame with floral & pearl embellishments.', '', [
      V('Standard', 149, 199, '5×7 in'),
      V('Deluxe', 299, 399, 'A4 Size')
    ]),
    P(41, 'Mini Plant Pot',                    'Accessories & Decor', 199, 269, 'mini,plant',      'succulent,pot',   'Mini (10 cm)', 'Adorable mini decorative plant pot for desks and shelves.'),
    P(42, 'Mini Mushrooms',                    'Accessories & Decor', 199, 269, 'mushroom,decor',  'craft,decor',     'Mini Set', 'Whimsical handcrafted mini mushroom decor pieces.'),
    P(43, 'Letter Keychains',                  'Accessories & Decor', 59,  89,  'resin,keychain',  'alphabet,charm',  'Custom Initial', 'Personalised initial letter keychain in glossy finish.'),
    P(44, 'Wall Decors',                       'Accessories & Decor', 250, 329, 'wall,decor',      'room,decor',      'Medium', 'Handcrafted aesthetic wall hanging decor for bedrooms and gift corners.'),
    P(45, 'Hair Band Clips',                   'Accessories & Decor', 149, 199, 'hairband',        'headband,cute',   'Standard', 'Stylish hair band and clip combo set.'),
    P(46, 'Phone Charms',                      'Accessories & Decor', 79,  119, 'phone,charm',     'beaded,charm',    'Standard', 'Trendy beaded aesthetic phone strap charm.'),
    P(47, 'Mini Baskets',                      'Accessories & Decor', 199, 269, 'mini,basket',     'woven,basket',    'Mini (14 cm)', 'Cute woven mini gift basket for hampers and desk storage.')
  ];

  /* ---------- Helpers ---------- */
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const money = n => '₹' + Math.round(n).toLocaleString('en-IN');
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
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
  let cart   = load('aara_cart', {});     // { id: qty }
  let favs   = load('aara_favs', []);     // [id]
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
          <img class="m1" src="${p.imgs[0]}" data-fb="${fb(p,1)}" alt="${esc(p.name)} – view 1" loading="lazy">
          <img class="m2" src="${p.imgs[1]}" data-fb="${fb(p,2)}" alt="${esc(p.name)} – view 2" loading="lazy">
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
    box.innerHTML = favs.map(id => { const p = byId(id); if (!p) return '';
      return `<div class="line">
        <img src="${p.imgs[0]}" data-fb="${fb(p,1)}" alt="${esc(p.name)}">
        <div><h4>${esc(p.name)}</h4><div class="lp">${money(p.price)}</div>
          <button type="button" class="go" data-fav-add="${p.id}">Move to cart</button></div>
        <button type="button" class="rm" data-fav-rm="${p.id}" aria-label="Remove"><svg class="i"><use href="#i-trash"/></svg></button>
      </div>`; }).join('');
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
        <img src="${p.imgs[0]}" data-fb="${fb(p,1)}" alt="${esc(displayName)}">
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
    if (rm)  { delete cart[rm.dataset.rm]; saveCart(); toast('Item removed'); }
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
    const last = orders[0];
    if (last && !form.name.value) {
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

  form.addEventListener('submit', e => {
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
      customer: { name: f.name.trim(), phone: f.phone.trim(), email: (f.email || '').trim(), address: f.address.trim(),
                  city: f.city.trim(), pincode: f.pincode.trim(), date: f.date || '', note: (f.note || '').trim() },
      items: t.items.map(({ p, displayName, price, q }) => ({ id: p.id, name: displayName, price, qty: q, img: p.imgs[0] })),
      sub: t.sub, disc: t.disc, coupon: t.disc ? coupon : '', ship: t.ship, total: t.total,
      payment: f.payment
    };

    orders.unshift(order); save('aara_orders', orders);     // saved on customer side
    const link = waLink(order);
    window.open(link, '_blank', 'noopener');                // send details to office WhatsApp

    cart = {}; coupon = null; save('aara_cart', cart); save('aara_coupon', null);
    updateBadges(); renderCart(); form.reset(); form.city.value = 'Chennai';

    $('#successId').textContent = order.id;
    $('#successWa').href = link;
    openPanel('successModal');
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

  /* ---------- Init ---------- */
  $('#year').textContent = new Date().getFullYear();
  renderProducts(); renderCart(); updateBadges();
})();
