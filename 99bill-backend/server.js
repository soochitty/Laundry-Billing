// server.js
const express = require('express');
require('dotenv').config();

const mysql = require("mysql2");
const bodyParser = require("body-parser");
const cors = require('cors');

const app = express();
const PORT = process.env.PORT; // choose your backend port

app.use(cors());
app.use(bodyParser.json()); // parse JSON requests


// ✅ MySQL Connection
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME
});

db.connect(err => {
  if (err) {
    console.error("Database connection failed: " + err.stack);
    return;
  }
  console.log("✅ Connected to MySQL Database!");
});


// API route to get customers
app.get("/api/customers", (req, res) => {
  db.query(
    "SELECT customer_id, name, phone, email, address, city, pincode, state, created_at FROM customers",
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(result);
    }
  );
});


// API: Insert Customer
app.post("/api/customers", (req, res) => {
  const { name, phone, email, address, city, pincode, state } = req.body;

  const sql = `
  INSERT INTO customers (name, phone, email, address, city , pincode ,state) VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(sql, [name, phone, email, address, city, state, pincode], (err, result) => {
    if (err) return res.status(500).send(err);
    res.send({ message: "Customer added successfully!", customerId: result.insertId });
  });
});

// Search customers by name (for dropdown search)
app.get("/api/customers/search", (req, res) => {
  const { name } = req.query;

  if (!name) {
    return res.status(400).send({ error: "Name query is required" });
  }

  const sql = `SELECT *
               FROM customers   
               WHERE name LIKE ? 
               ORDER BY name ASC 
               LIMIT 10`;   // limit for dropdown suggestions

  db.query(sql, [`%${name}%`], (err, results) => {
    if (err) {
      console.error("MySQL Error:", err);
      return res.status(500).send({ error: err.message });
    }
    res.json(results);
  });
});


//call for stored procedure for creating orders
app.post("/orders", async (req, res) => {
  const {
    customer_id, name, order_date, number_pcs,
    delivery_date, amount, paid_amount, due_date,
    invoice_date, details
  } = req.body;

  const [rows] = await db.query(
    "CALL create_order_with_invoice_and_details(?,?,?,?,?,?,?,?,?,?)",
    [
      customer_id, name, order_date, number_pcs,
      delivery_date, amount, paid_amount, due_date,
      invoice_date, JSON.stringify(details)
    ]
  );

  res.json({ success: true, result: rows });
});



// Search customers by name (for dropdown search)
app.get("/api/order", (req, res) => {
  const { id } = req.query;

  if (!id) {
    return res.status(400).send({ error: "Name query is required" });
  }

  const sql = `SELECT *
               FROM orders   
               WHERE customer_id LIKE ? 
               ORDER BY customer_id ASC 
               LIMIT 10`;   // limit for dropdown suggestions

  db.query(sql, [`%${id}%`], (err, results) => {
    if (err) {
      console.error("MySQL Error:", err);
      return res.status(500).send({ error: err.message });
    }
    res.json(results);
  });
});


// Start server
app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});
