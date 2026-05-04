import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import initSqlJs from 'sql.js';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { readFileSync, writeFileSync, existsSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;
const ADMIN_EMAIL = 'vuniqidaki@gmail.com';

app.use(cors());
app.use(express.json());

let db;

// Email transporter (Gmail - requires EMAIL_USER + EMAIL_PASS app password in .env)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

async function sendOrderEmails(orderId, order) {
  const items = typeof order.items === 'string' ? JSON.parse(order.items) : order.items;
  const itemsList = items.map(i => `  • ${i.name} (${i.brand}) × ${i.quantity} — $${(i.price * i.quantity).toFixed(2)}`).join('\n');

  const adminHtml = `
    <h2>New Order #${orderId}</h2>
    <p><strong>Customer:</strong> ${order.customerName}</p>
    <p><strong>Email:</strong> ${order.email}</p>
    <p><strong>Phone:</strong> ${order.phone}</p>
    <p><strong>Address:</strong> ${order.address}, ${order.city}</p>
    ${order.notes ? `<p><strong>Notes:</strong> ${order.notes}</p>` : ''}
    <h3>Items:</h3>
    <pre>${itemsList}</pre>
    <p><strong>Total: $${parseFloat(order.total).toFixed(2)}</strong></p>
    <p>Payment: Cash on Delivery (COD)</p>
  `;

  const customerHtml = `
    <h2>Thank you for your order!</h2>
    <p>Dear ${order.customerName},</p>
    <p>Your order <strong>#${orderId}</strong> has been received.</p>
    <h3>Order Summary:</h3>
    <pre>${itemsList}</pre>
    <p><strong>Total: $${parseFloat(order.total).toFixed(2)}</strong></p>
    <p>Payment: Cash on Delivery (COD) - Pay when your order arrives.</p>
    <p>We'll notify you when your order ships.</p>
    <p>— LF Perfumes</p>
  `;

  const mailOptions = [
    {
      from: process.env.EMAIL_USER,
      to: ADMIN_EMAIL,
      subject: `[LF Perfumes] New Order #${orderId} from ${order.customerName}`,
      html: adminHtml
    },
    {
      from: process.env.EMAIL_USER,
      to: order.email,
      subject: `LF Perfumes - Order #${orderId} Confirmation`,
      html: customerHtml
    }
  ];

  for (const opts of mailOptions) {
    try {
      await transporter.sendMail(opts);
      console.log(`Email sent to ${opts.to}`);
    } catch (err) {
      console.error(`Failed to send email to ${opts.to}:`, err.message);
    }
  }
}

async function initDatabase() {
  const SQL = await initSqlJs();
  const dbPath = join(__dirname, 'orders.db');

  if (existsSync(dbPath)) {
    const fileBuffer = readFileSync(dbPath);
    db = new SQL.Database(fileBuffer);
  } else {
    db = new SQL.Database();
  }

  db.run(`
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      address TEXT NOT NULL,
      city TEXT NOT NULL,
      notes TEXT,
      items TEXT NOT NULL,
      total REAL NOT NULL,
      payment_method TEXT DEFAULT 'COD',
      status TEXT DEFAULT 'pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  const data = db.export();
  writeFileSync(dbPath, Buffer.from(data));
}

function saveDatabase() {
  const dbPath = join(__dirname, 'orders.db');
  const data = db.export();
  writeFileSync(dbPath, Buffer.from(data));
}

// POST - Create new order
app.post('/api/orders', async (req, res) => {
  try {
    const { customerName, email, phone, address, city, notes, items, total } = req.body;

    if (!customerName || !email || !phone || !address || !city || !items || total === undefined) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: customerName, email, phone, address, city, items, total'
      });
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'items must be a non-empty array'
      });
    }

    const numericTotal = Number(total);
    if (!Number.isFinite(numericTotal) || numericTotal <= 0) {
      return res.status(400).json({
        success: false,
        error: 'total must be a positive number'
      });
    }

    db.run(
      `INSERT INTO orders (customer_name, email, phone, address, city, notes, items, total)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        customerName,
        email,
        phone,
        address,
        city,
        notes || '',
        JSON.stringify(items),
        numericTotal
      ]
    );

    const result = db.exec('SELECT last_insert_rowid() as id');
    const orderId = result[0]?.values[0]?.[0] || 0;

    saveDatabase();

    // Send emails (non-blocking)
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      sendOrderEmails(orderId, {
        customerName,
        email,
        phone,
        address,
        city,
        notes,
        items,
        total
      }).catch(err => console.error('Email error:', err));
    } else {
      console.log('Email not configured (set EMAIL_USER and EMAIL_PASS in .env)');
    }

    res.status(201).json({
      success: true,
      orderId,
      message: 'Order placed successfully. Payment: Cash on Delivery (COD)'
    });
  } catch (err) {
    console.error('Order error:', err);
    res.status(500).json({ success: false, error: `Failed to place order: ${err.message}` });
  }
});

// GET - Fetch all orders
app.get('/api/orders', (req, res) => {
  try {
    const result = db.exec('SELECT * FROM orders ORDER BY created_at DESC');
    const columns = result[0]?.columns || [];
    const values = result[0]?.values || [];
    const orders = values.map(row => {
      const obj = {};
      columns.forEach((col, i) => (obj[col] = row[i]));
      return obj;
    });
    res.json({ success: true, orders });
  } catch (err) {
    console.error('Fetch orders error:', err);
    res.status(500).json({ success: false, error: 'Failed to fetch orders' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ ok: true });
});

initDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log(`Database: server/orders.db`);
    console.log(`Emails: ${process.env.EMAIL_USER ? 'Configured' : 'Not configured (add .env)'}`);
  });
}).catch(err => {
  console.error('Failed to init database:', err);
  process.exit(1);
});
