const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public')); // serve frontend

// DB connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'jans_cafe'
});

db.connect(err => {
  if (err) {
    console.error(err);
    return;
  }
  console.log('✅ MySQL Connected');
});

// REGISTER
app.post('/register', (req, res) => {
  const { name, email, password, contact } = req.body;

  const sql = "INSERT INTO users (name, email, password, contact) VALUES (?, ?, ?, ?)";

  db.query(sql, [name, email, password, contact], (err, result) => {
    if (err) {
      return res.status(500).send("Email already exists!");
    }
    res.send("✅ Registered successfully!");
  });
});

// LOGIN
app.post('/login', (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email = ? AND password = ?";

  db.query(sql, [email, password], (err, results) => {
    if (err) return res.status(500).send(err);

    if (results.length > 0) {
      res.send("success");
    } else {
      res.status(401).send("Invalid credentials");
    }
  });
});

app.listen(3000, () => {
  console.log('🚀 Server running at http://localhost:3000');
});