const express = require('express');
const cors = require('cors');
const Database = require('better-sqlite3');
const bcrypt = require('bcryptjs');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Initialize SQLite database file
const db = new Database(path.join(__dirname, 'mdexports.db'));

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'Buyer',
    name TEXT,
    phone TEXT,
    company TEXT,
    iec_code TEXT,
    is_registered INTEGER NOT NULL DEFAULT 0,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS seller_submissions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    submission_code TEXT UNIQUE NOT NULL,
    date TEXT NOT NULL,
    product_name TEXT NOT NULL,
    category TEXT DEFAULT 'General',
    quantity TEXT DEFAULT 'N/A',
    seller_email TEXT NOT NULL,
    iec_code TEXT,
    status TEXT NOT NULL DEFAULT 'Pending Review',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    date TEXT NOT NULL,
    buyer TEXT NOT NULL,
    location TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'New Order',
    phone TEXT,
    note TEXT,
    items_json TEXT NOT NULL
  );
`);

// Seed Admin account (password: admin123) if not exists
const adminEmail = 'mdimpexports@gmail.com';
const existingAdmin = db.prepare('SELECT id FROM users WHERE email = ?').get(adminEmail);
if (!existingAdmin) {
  const hash = bcrypt.hashSync('admin123', 10);
  db.prepare(`
    INSERT INTO users (email, password_hash, role, name, is_registered)
    VALUES (?, ?, 'Admin', 'Mathan Duraisamy', 1)
  `).run(adminEmail, hash);
}

// Seed initial Orders if empty
const orderCount = db.prepare('SELECT COUNT(*) as count FROM orders').get().count;
if (orderCount === 0) {
  const insertOrder = db.prepare(`
    INSERT INTO orders (id, date, buyer, location, status, phone, note, items_json)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  insertOrder.run(
    '#MD-5552351', '1 Jan 2027, 09:15 AM', 'Arjun Exports LLC', 'Dubai, UAE',
    'On Delivery', '+971 50 123 4567',
    'Please include phytosanitary certificate and vacuum-pack all spice cartons.',
    JSON.stringify([
      { name: 'Organic Erode Turmeric', qty: '2,000 kg', spec: 'Export Grade A' },
      { name: 'W320 Cashew Kernels', qty: '800 kg', spec: 'Vacuum Packed' },
      { name: 'Combed Cotton T-Shirts', qty: '980 pcs', spec: '180 GSM Bio-washed' },
    ])
  );
  insertOrder.run(
    '#MD-5552352', '31 Dec 2026, 04:40 PM', 'Global Looms UK', 'London, UK',
    'New Order', '+44 20 7946 0958',
    '180 GSM bio-washed cotton preferred. Confirm vessel schedule.',
    JSON.stringify([
      { name: 'Combed Cotton T-Shirts', qty: '2,420 pcs', spec: '180 GSM Bio-washed' },
    ])
  );
  insertOrder.run(
    '#MD-5552353', '28 Dec 2026, 11:20 AM', 'Pacific Fresh Imports', 'Singapore',
    'Delivered', '+65 6789 1234',
    'Cold-chain container delivery completed on time.',
    JSON.stringify([
      { name: 'Fresh Export Vegetables', qty: '3,200 kg', spec: 'Cold-Chain Certified' },
    ])
  );
}

// ---------- AUTH ROUTES ----------

app.post('/api/register', (req, res) => {
  const { email, password, role = 'Buyer' } = req.body;
  const cleanEmail = (email || '').trim().toLowerCase();

  if (!cleanEmail || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  try {
    const hash = bcrypt.hashSync(password, 10);
    db.prepare(`
      INSERT INTO users (email, password_hash, role, is_registered)
      VALUES (?, ?, ?, 0)
    `).run(cleanEmail, hash, role === 'Seller' ? 'Seller' : 'Buyer');

    return res.json({ email: cleanEmail, role, isRegistered: false });
  } catch (err) {
    return res.status(409).json({ error: 'Account already exists with this email.' });
  }
});

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  const cleanEmail = (email || '').trim().toLowerCase();

  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(cleanEmail);
  if (!user) {
    return res.status(401).json({ error: 'Account not found. Please create an account first.' });
  }

  const valid = bcrypt.compareSync(password || '', user.password_hash);
  if (!valid) {
    return res.status(401).json({ error: 'Incorrect password.' });
  }

  return res.json({
    email: user.email,
    role: user.role,
    isRegistered: Boolean(user.is_registered),
    profile: {
      name: user.name || '',
      email: user.email,
      phone: user.phone || '',
      company: user.company || '',
      iecCode: user.iec_code || '',
      role: user.role,
    },
  });
});

// ---------- PROFILE (ONE-TIME GATE) ----------

app.post('/api/profile', (req, res) => {
  const { email, name, phone, company, iecCode, role } = req.body;
  const cleanEmail = (email || '').trim().toLowerCase();
  const cleanIec = (iecCode || '').trim().toUpperCase();

  if (!cleanEmail || !name || !phone) {
    return res.status(400).json({ error: 'Name, email, and phone are required.' });
  }
  if (role === 'Seller' && !cleanIec) {
    return res.status(400).json({ error: 'IEC Code is mandatory for Sellers.' });
  }

  const result = db.prepare(`
    UPDATE users
    SET name = ?, phone = ?, company = ?, iec_code = ?, role = COALESCE(?, role), is_registered = 1
    WHERE email = ?
  `).run(name.trim(), phone.trim(), (company || '').trim(), cleanIec, role || null, cleanEmail);

  if (result.changes === 0) {
    return res.status(404).json({ error: 'User not found.' });
  }

  return res.json({ ok: true, profile: { email: cleanEmail, name, phone, company, iecCode: cleanIec, role } });
});

// ---------- SELLER SUBMISSIONS (PRIVATE TO ADMIN) ----------

// Seller submits a product
app.post('/api/submissions', (req, res) => {
  const { productName, category, quantity, sellerEmail, iecCode } = req.body;
  if (!productName || !sellerEmail) {
    return res.status(400).json({ error: 'Product name and seller email are required.' });
  }

  const code = `SP-${Date.now()}`;
  const date = new Date().toLocaleDateString('en-IN');

  db.prepare(`
    INSERT INTO seller_submissions (submission_code, date, product_name, category, quantity, seller_email, iec_code, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, 'Pending Review')
  `).run(code, date, productName.trim(), category || 'General', quantity || 'N/A', sellerEmail.trim().toLowerCase(), iecCode || '');

  return res.json({ ok: true, id: code, date, status: 'Pending Review' });
});

// Admin fetches all seller submissions
app.get('/api/submissions', (req, res) => {
  const rows = db.prepare('SELECT * FROM seller_submissions ORDER BY id DESC').all();
  const formatted = rows.map((r) => ({
    id: r.submission_code,
    date: r.date,
    productName: r.product_name,
    category: r.category,
    quantity: r.quantity,
    sellerEmail: r.seller_email,
    iecCode: r.iec_code,
    status: r.status,
  }));
  return res.json(formatted);
});

// Admin approves/updates submission status
app.patch('/api/submissions/:id', (req, res) => {
  const { status } = req.body;
  db.prepare('UPDATE seller_submissions SET status = ? WHERE submission_code = ?').run(status, req.params.id);
  return res.json({ ok: true });
});

// Admin deletes submission
app.delete('/api/submissions/:id', (req, res) => {
  db.prepare('DELETE FROM seller_submissions WHERE submission_code = ?').run(req.params.id);
  return res.json({ ok: true });
});

// ---------- ORDERS ----------

app.get('/api/orders', (req, res) => {
  const rows = db.prepare('SELECT * FROM orders').all();
  return res.json(
    rows.map((r) => ({
      id: r.id,
      date: r.date,
      buyer: r.buyer,
      location: r.location,
      status: r.status,
      phone: r.phone,
      note: r.note,
      items: JSON.parse(r.items_json || '[]'),
    }))
  );
});

app.patch('/api/orders/:id', (req, res) => {
  const { status } = req.body;
  db.prepare('UPDATE orders SET status = ? WHERE id = ?').run(status, req.params.id);
  return res.json({ ok: true });
});

// app.get('/', (req, res) => {
//   res.send(`
//     <!DOCTYPE html>
//     <html>
//     <head>
//       <title>MD Exports - REST API</title>
//       <style>
//         body { font-family: system-ui, sans-serif; background: #061A33; color: #f8fafc; padding: 40px; }
//         h1 { color: #d4af37; margin-bottom: 6px; }
//         p { color: #cbd5e1; margin-top: 0; }
//         .card { background: #0c2547; border: 1px solid #1e3a5f; border-radius: 10px; padding: 20px; max-width: 650px; margin-top: 20px; }
//         a { color: #facc15; text-decoration: none; font-weight: 600; }
//         a:hover { text-decoration: underline; }
//         li { margin: 10px 0; }
//         code { background: #04101f; padding: 3px 6px; border-radius: 4px; color: #93c5fd; }
//       </style>
//     </head>
//     <body>
//       <h1>MD Exports REST API</h1>
//       <p>Server is live on <strong>http://localhost:5000</strong></p>
//       <div class="card">
//         <h3>GET Endpoints (click to view in browser)</h3>
//         <ul>
//           <li><a href="/api/health" target="_blank">/api/health</a> — API status</li>
//           <li><a href="/api/orders" target="_blank">/api/orders</a> — View all orders from SQLite</li>
//           <li><a href="/api/submissions" target="_blank">/api/submissions</a> — View all seller submissions</li>
//         </ul>
//         <h3>POST / PATCH / DELETE Endpoints</h3>
//         <ul>
//           <li><code>POST /api/register</code> — Create Buyer/Seller account</li>
//           <li><code>POST /api/login</code> — Authenticate user</li>
//           <li><code>POST /api/profile</code> — Save profile & IEC code</li>
//           <li><code>POST /api/submissions</code> — Submit seller product</li>
//           <li><code>PATCH /api/submissions/:id</code> — Update submission status</li>
//           <li><code>DELETE /api/submissions/:id</code> — Delete submission</li>
//           <li><code>PATCH /api/orders/:id</code> — Update order status</li>
//         </ul>
//       </div>
//     </body>
//     </html>
//   `);
// });

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'MD Exports API' });
});


const distDir = path.resolve(__dirname, '..', 'dist');

app.use(express.static(distDir));
app.use((req, res, next) => {
  if (req.path.startsWith('/api')) return next();
  res.sendFile(path.join(distDir, 'index.html'));
});


app.listen(PORT, () => {
  console.log(`MD Exports Backend running at http://localhost:${PORT}`);
});


