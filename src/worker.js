// Cloudflare Worker Entry Point for Aara Giftz (Workers + Static Assets + D1)

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store'
    }
  });

const err = (message, status = 400) => json({ ok: false, error: message }, status);

async function sha256(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}

async function signToken(payload, secret) {
  const data = btoa(JSON.stringify(payload));
  const sig = await sha256(`${data}.${secret}`);
  return `${data}.${sig}`;
}

async function verifyToken(token, secret) {
  if (!token || !token.includes('.')) return null;
  const [data, sig] = token.split('.');
  const expected = await sha256(`${data}.${secret}`);
  if (sig !== expected) return null;
  try {
    const parsed = JSON.parse(atob(data));
    if (parsed.exp && Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

function getBearer(req) {
  const auth = req.headers.get('Authorization') || '';
  return auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
}

function mapProduct(row) {
  return {
    id: row.id,
    sort_order: row.sort_order,
    name: row.name,
    cat: row.category,
    price: row.price,
    mrp: row.mrp,
    size: row.size,
    desc: row.description,
    badge: row.badge,
    variants: row.variants_json ? JSON.parse(row.variants_json) : null,
    imgs: row.imgs_json ? JSON.parse(row.imgs_json) : ['media/logo.jpeg', 'media/logo.jpeg'],
    is_active: !!row.is_active
  };
}

async function handleApi(request, env, route) {
  const db = env.DB;
  if (!db) return err('Database binding (DB) not configured.', 503);

  const secret = env.APP_SECRET || 'aara-giftz-edge-secret-2026';
  const adminPass = env.ADMIN_PASSWORD || 'Aaragiftz26';
  const method = request.method.toUpperCase();

  let body = {};
  if (['POST', 'PUT', 'PATCH'].includes(method)) {
    try { body = await request.json(); } catch { body = {}; }
  }

  try {
    if (route === '/health' && method === 'GET') {
      const pCount = await db.prepare('SELECT COUNT(*) as c FROM products').first();
      const oCount = await db.prepare('SELECT COUNT(*) as c FROM orders').first();
      const uCount = await db.prepare('SELECT COUNT(*) as c FROM users').first();
      return json({
        ok: true,
        dbBound: true,
        products: pCount?.c || 0,
        orders: oCount?.c || 0,
        users: uCount?.c || 0
      });
    }

    if (route === '/products' && method === 'GET') {
      const { results } = await db
        .prepare('SELECT * FROM products WHERE is_active = 1 ORDER BY sort_order ASC, id ASC')
        .all();
      return json({ ok: true, products: results.map(mapProduct) });
    }

    if (route === '/auth/register' && method === 'POST') {
      const phone = String(body.phone || '').replace(/\D/g, '');
      const pin = String(body.pin || '').trim();
      const name = String(body.name || '').trim();
      const email = String(body.email || '').trim();
      const birthday = String(body.birthday || '').trim();
      const wedding_date = String(body.wedding_date || '').trim();

      if (!/^[6-9]\d{9}$/.test(phone)) return err('Enter a valid 10-digit mobile number.');
      if (!/^\d{4,6}$/.test(pin)) return err('PIN must be 4 to 6 digits.');
      if (name.length < 2) return err('Please enter your name.');

      const existing = await db.prepare('SELECT id, pin_hash FROM users WHERE phone = ?').bind(phone).first();
      const pinHash = await sha256(`${phone}:${pin}`);

      if (existing && existing.pin_hash !== 'GUEST') {
        return err('Phone number already registered. Please login.');
      }

      if (existing && existing.pin_hash === 'GUEST') {
        await db.prepare(
          'UPDATE users SET name = ?, email = ?, pin_hash = ?, birthday = ?, wedding_date = ? WHERE phone = ?'
        ).bind(name, email, pinHash, birthday, wedding_date, phone).run();
      } else {
        await db.prepare(
          'INSERT INTO users (phone, name, email, pin_hash, birthday, wedding_date) VALUES (?, ?, ?, ?, ?, ?)'
        ).bind(phone, name, email, pinHash, birthday, wedding_date).run();
      }

      const user = await db.prepare(
        'SELECT id, phone, name, email, birthday, wedding_date, address, city, pincode, order_count FROM users WHERE phone = ?'
      ).bind(phone).first();
      const token = await signToken({ role: 'user', phone, exp: Date.now() + 30 * 86400000 }, secret);
      return json({ ok: true, token, user });
    }

    if (route === '/auth/login' && method === 'POST') {
      const phone = String(body.phone || '').replace(/\D/g, '');
      const pin = String(body.pin || '').trim();
      if (!/^[6-9]\d{9}$/.test(phone) || !/^\d{4,6}$/.test(pin)) {
        return err('Enter valid phone number and 4–6 digit PIN.');
      }
      const user = await db.prepare('SELECT * FROM users WHERE phone = ?').bind(phone).first();
      if (!user || user.pin_hash === 'GUEST') return err('Account not found. Please register first.', 404);
      const pinHash = await sha256(`${phone}:${pin}`);
      if (user.pin_hash !== pinHash) return err('Incorrect PIN. Contact admin on WhatsApp or use Email reset.', 401);

      const token = await signToken({ role: 'user', phone, exp: Date.now() + 30 * 86400000 }, secret);
      delete user.pin_hash;
      return json({ ok: true, token, user });
    }

    if (route === '/auth/forgot' && method === 'POST') {
      const phone = String(body.phone || '').replace(/\D/g, '');
      const email = String(body.email || '').trim();
      if (!/^[6-9]\d{9}$/.test(phone)) return err('Enter a valid 10-digit mobile number.');
      await db.prepare('INSERT INTO reset_requests (user_phone, email) VALUES (?, ?)').bind(phone, email).run();
      return json({ ok: true, message: 'Reset request logged.' });
    }

    if (route === '/user/me' && method === 'GET') {
      const auth = await verifyToken(getBearer(request), secret);
      if (!auth || auth.role !== 'user') return err('Unauthorized', 401);
      const user = await db.prepare(
        "SELECT id, phone, name, email, birthday, wedding_date, address, city, pincode, order_count, pin_hash = 'GUEST' as needs_pin FROM users WHERE phone = ?"
      ).bind(auth.phone).first();
      if (!user) return err('User not found', 404);

      const { results: orders } = await db.prepare(
        'SELECT * FROM orders WHERE user_phone = ? ORDER BY created_at DESC'
      ).bind(auth.phone).all();
      const { results: gifts } = await db.prepare(
        'SELECT * FROM user_gifts WHERE user_phone = ? ORDER BY created_at DESC'
      ).bind(auth.phone).all();

      return json({
        ok: true,
        user,
        orders: orders.map(o => ({ ...o, items: JSON.parse(o.items_json || '[]') })),
        gifts
      });
    }

    if (route === '/user/profile' && method === 'PUT') {
      const auth = await verifyToken(getBearer(request), secret);
      if (!auth || auth.role !== 'user') return err('Unauthorized', 401);
      await db.prepare(
        'UPDATE users SET name = ?, email = ?, birthday = ?, wedding_date = ?, address = ?, city = ?, pincode = ? WHERE phone = ?'
      ).bind(
        String(body.name || '').trim(),
        String(body.email || '').trim(),
        String(body.birthday || '').trim(),
        String(body.wedding_date || '').trim(),
        String(body.address || '').trim(),
        String(body.city || 'Chennai').trim(),
        String(body.pincode || '').trim(),
        auth.phone
      ).run();
      return json({ ok: true });
    }

    if (route === '/user/set-pin' && method === 'POST') {
      const auth = await verifyToken(getBearer(request), secret);
      if (!auth || auth.role !== 'user') return err('Unauthorized', 401);
      const pin = String(body.pin || '').trim();
      if (!/^\d{4,6}$/.test(pin)) return err('PIN must be 4 to 6 digits.');
      const pinHash = await sha256(`${auth.phone}:${pin}`);
      await db.prepare('UPDATE users SET pin_hash = ? WHERE phone = ?').bind(pinHash, auth.phone).run();
      return json({ ok: true });
    }

    if (route === '/user/scratch-gift' && method === 'POST') {
      const auth = await verifyToken(getBearer(request), secret);
      if (!auth || auth.role !== 'user') return err('Unauthorized', 401);
      const giftId = Number(body.id);
      await db.prepare(
        "UPDATE user_gifts SET is_scratched = 1, status = 'Scratched' WHERE id = ? AND user_phone = ?"
      ).bind(giftId, auth.phone).run();
      return json({ ok: true });
    }

    if (route === '/orders' && method === 'POST') {
      const phone = String(body.customer?.phone || '').replace(/\D/g, '');
      if (!/^[6-9]\d{9}$/.test(phone)) return err('Valid phone number required.');

      await db.prepare(
        `INSERT INTO orders (id, user_phone, customer_name, customer_email, address, city, pincode, delivery_date, note, items_json, subtotal, discount, coupon, shipping, total, payment, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Order Placed')`
      ).bind(
        body.id,
        phone,
        body.customer.name,
        body.customer.email || '',
        body.customer.address,
        body.customer.city || 'Chennai',
        body.customer.pincode,
        body.customer.date || '',
        body.customer.note || '',
        JSON.stringify(body.items || []),
        body.sub,
        body.disc || 0,
        body.coupon || '',
        body.ship || 0,
        body.total,
        body.payment || 'UPI / Online Payment (Prepaid)'
      ).run();

      const existingUser = await db.prepare('SELECT id, pin_hash FROM users WHERE phone = ?').bind(phone).first();
      let needsPin = true;
      if (existingUser) {
        needsPin = existingUser.pin_hash === 'GUEST';
        await db.prepare(
          "UPDATE users SET name = COALESCE(NULLIF(name, ''), ?), order_count = order_count + 1, address = COALESCE(NULLIF(address, ''), ?), city = COALESCE(NULLIF(city, ''), ?), pincode = COALESCE(NULLIF(pincode, ''), ?) WHERE phone = ?"
        ).bind(body.customer.name, body.customer.address, body.customer.city || 'Chennai', body.customer.pincode, phone).run();
      } else {
        await db.prepare(
          "INSERT INTO users (phone, name, email, pin_hash, address, city, pincode, order_count) VALUES (?, ?, ?, 'GUEST', ?, ?, ?, 1)"
        ).bind(phone, body.customer.name, body.customer.email || '', body.customer.address, body.customer.city || 'Chennai', body.customer.pincode).run();
      }
      const user = await db.prepare(
        "SELECT id, phone, name, email, birthday, wedding_date, address, city, pincode, order_count, pin_hash = 'GUEST' as needs_pin FROM users WHERE phone = ?"
      ).bind(phone).first();
      const token = await signToken({ role: 'user', phone, exp: Date.now() + 30 * 86400000 }, secret);
      return json({ ok: true, id: body.id, needsPin, token, user });
    }

    if (route === '/admin/login' && method === 'POST') {
      if (body.username === 'admin' && body.password === adminPass) {
        const token = await signToken({ role: 'admin', exp: Date.now() + 7 * 86400000 }, secret);
        return json({ ok: true, token });
      }
      return err('Invalid admin credentials.', 401);
    }

    if (route.startsWith('/admin/')) {
      const auth = await verifyToken(getBearer(request), secret);
      if (!auth || auth.role !== 'admin') return err('Admin unauthorized', 401);

      if (route === '/admin/dashboard' && method === 'GET') {
        const [products, orders, users, giftCards, userGifts, resets] = await Promise.all([
          db.prepare('SELECT * FROM products ORDER BY sort_order ASC, id ASC').all(),
          db.prepare('SELECT * FROM orders ORDER BY created_at DESC LIMIT 200').all(),
          db.prepare("SELECT id, phone, name, email, birthday, wedding_date, address, city, pincode, order_count, pin_hash != 'GUEST' as registered, created_at FROM users ORDER BY order_count DESC, created_at DESC").all(),
          db.prepare('SELECT * FROM gift_cards ORDER BY id DESC').all(),
          db.prepare('SELECT * FROM user_gifts ORDER BY created_at DESC').all(),
          db.prepare('SELECT * FROM reset_requests ORDER BY created_at DESC LIMIT 50').all()
        ]);
        return json({
          ok: true,
          products: products.results.map(mapProduct),
          orders: orders.results.map(o => ({ ...o, items: JSON.parse(o.items_json || '[]') })),
          users: users.results,
          giftCards: giftCards.results,
          userGifts: userGifts.results,
          resetRequests: resets.results
        });
      }

      if (route.startsWith('/admin/orders/') && method === 'PUT') {
        const id = route.split('/').pop();
        await db.prepare('UPDATE orders SET status = ? WHERE id = ?').bind(String(body.status || 'Order Placed'), id).run();
        return json({ ok: true });
      }

      if (route.startsWith('/admin/orders/') && method === 'DELETE') {
        const id = route.split('/').pop();
        await db.prepare('DELETE FROM orders WHERE id = ?').bind(id).run();
        return json({ ok: true });
      }

      if (route === '/admin/products' && method === 'POST') {
        const maxRow = await db.prepare('SELECT COALESCE(MAX(sort_order), 0) as m FROM products').first();
        const sortOrder = (maxRow?.m || 0) + 1;
        const imgs = Array.isArray(body.imgs) && body.imgs.length ? body.imgs : ['media/logo.jpeg', 'media/logo.jpeg'];
        const res = await db.prepare(
          `INSERT INTO products (sort_order, name, category, price, mrp, size, description, badge, variants_json, imgs_json, is_active)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        ).bind(
          sortOrder,
          String(body.name || 'New Gift'),
          String(body.cat || 'Bouquets'),
          Number(body.price) || 199,
          Number(body.mrp) || 299,
          String(body.size || 'Standard'),
          String(body.desc || ''),
          String(body.badge || ''),
          body.variants ? JSON.stringify(body.variants) : null,
          JSON.stringify(imgs),
          body.is_active === false ? 0 : 1
        ).run();
        return json({ ok: true, id: res.meta?.last_row_id });
      }

      if (route === '/admin/products/reorder' && method === 'POST') {
        const ids = Array.isArray(body.ids) ? body.ids : [];
        const stmts = ids.map((id, idx) => db.prepare('UPDATE products SET sort_order = ? WHERE id = ?').bind(idx + 1, id));
        if (stmts.length) await db.batch(stmts);
        return json({ ok: true });
      }

      if (route.startsWith('/admin/products/') && method === 'PUT') {
        const id = Number(route.split('/').pop());
        await db.prepare(
          `UPDATE products SET name = ?, category = ?, price = ?, mrp = ?, size = ?, description = ?, badge = ?, is_active = ? WHERE id = ?`
        ).bind(
          String(body.name || ''),
          String(body.cat || 'Bouquets'),
          Number(body.price) || 0,
          Number(body.mrp) || 0,
          String(body.size || 'Standard'),
          String(body.desc || ''),
          String(body.badge || ''),
          body.is_active ? 1 : 0,
          id
        ).run();
        return json({ ok: true });
      }

      if (route.startsWith('/admin/products/') && method === 'DELETE') {
        const id = Number(route.split('/').pop());
        await db.prepare('DELETE FROM products WHERE id = ?').bind(id).run();
        return json({ ok: true });
      }

      if (route.startsWith('/admin/users/') && route.endsWith('/reset-pin') && method === 'POST') {
        const phone = route.split('/')[3];
        const pin = String(body.pin || '').trim();
        if (!/^\d{4,6}$/.test(pin)) return err('New PIN must be 4 to 6 digits.');
        const pinHash = await sha256(`${phone}:${pin}`);
        await db.prepare('UPDATE users SET pin_hash = ? WHERE phone = ?').bind(pinHash, phone).run();
        await db.prepare("UPDATE reset_requests SET status = 'Resolved' WHERE user_phone = ?").bind(phone).run();
        return json({ ok: true });
      }

      if (route.startsWith('/admin/users/') && method === 'PUT') {
        const phone = route.split('/').pop();
        await db.prepare(
          'UPDATE users SET name = ?, email = ?, birthday = ?, wedding_date = ?, address = ?, city = ?, pincode = ? WHERE phone = ?'
        ).bind(
          String(body.name || ''),
          String(body.email || ''),
          String(body.birthday || ''),
          String(body.wedding_date || ''),
          String(body.address || ''),
          String(body.city || 'Chennai'),
          String(body.pincode || ''),
          phone
        ).run();
        return json({ ok: true });
      }

      if (route.startsWith('/admin/users/') && method === 'DELETE') {
        const phone = route.split('/').pop();
        await db.batch([
          db.prepare('DELETE FROM users WHERE phone = ?').bind(phone),
          db.prepare('DELETE FROM reset_requests WHERE user_phone = ?').bind(phone),
          db.prepare('DELETE FROM user_gifts WHERE user_phone = ?').bind(phone)
        ]);
        return json({ ok: true });
      }

      if (route === '/admin/gift-cards' && method === 'POST') {
        const res = await db.prepare(
          'INSERT INTO gift_cards (title, description, img, is_default) VALUES (?, ?, ?, 1)'
        ).bind(
          String(body.title || 'Surprise Gift'),
          String(body.description || ''),
          String(body.img || 'media/products/p1_a.png')
        ).run();
        return json({ ok: true, id: res.meta?.last_row_id });
      }

      if (route.startsWith('/admin/gift-cards/') && method === 'DELETE') {
        const id = Number(route.split('/').pop());
        await db.prepare('DELETE FROM gift_cards WHERE id = ?').bind(id).run();
        return json({ ok: true });
      }

      if (route.startsWith('/admin/user-gifts/') && method === 'DELETE') {
        const id = Number(route.split('/').pop());
        await db.prepare('DELETE FROM user_gifts WHERE id = ?').bind(id).run();
        return json({ ok: true });
      }

      if (route === '/admin/send-gift' && method === 'POST') {
        const phone = String(body.user_phone || '').replace(/\D/g, '');
        if (!/^[6-9]\d{9}$/.test(phone)) return err('Valid customer phone required.');
        const code = String(body.voucher_code || `AARA-GIFT-${Math.floor(1000 + Math.random() * 9000)}`);
        await db.prepare(
          "INSERT INTO user_gifts (user_phone, gift_card_id, gift_title, gift_note, voucher_code, is_scratched, milestone_order, status) VALUES (?, ?, ?, ?, ?, 0, ?, 'Sent')"
        ).bind(
          phone,
          body.gift_card_id || null,
          String(body.gift_title || 'Unique Loyalty Gift'),
          String(body.gift_note || 'Unlocked on completing 3 orders (T&C apply).'),
          code,
          Number(body.milestone_order) || 3
        ).run();
        return json({ ok: true, voucher_code: code });
      }

      if (route === '/admin/seed-products' && method === 'POST') {
        const countRow = await db.prepare('SELECT COUNT(*) as c FROM products').first();
        if ((countRow?.c || 0) > 0) return json({ ok: true, seeded: 0, message: 'Products already exist.' });
        const list = Array.isArray(body.products) ? body.products : [];
        const stmts = list.map((p, idx) =>
          db.prepare(
            `INSERT INTO products (id, sort_order, name, category, price, mrp, size, description, badge, variants_json, imgs_json, is_active)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)`
          ).bind(
            p.id, idx + 1, p.name, p.cat, p.price, p.mrp, p.size || 'Standard',
            p.desc || '', p.badge || '',
            p.variants ? JSON.stringify(p.variants) : null,
            JSON.stringify(p.imgs || [])
          )
        );
        if (stmts.length) await db.batch(stmts);
        return json({ ok: true, seeded: stmts.length });
      }
    }

    return err('Not found', 404);
  } catch (e) {
    return err(e.message || 'Server error', 500);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/')) {
      const route = url.pathname.slice(4); // strip '/api'
      return handleApi(request, env, route);
    }
    return env.ASSETS.fetch(request);
  }
};
