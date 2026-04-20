// 1. Import packages
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

// 2. Create app
const app = express();

// 3. Middleware
app.use(cors());
app.use(express.json());

// 4. Database connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Sakshibarwade@1234",   // ⚠️ put your MySQL password here
  database: "shoehub"
});

// 5. Connect to MySQL
db.connect((err) => {
  if (err) {
    console.log("Database Error:", err);
  } else {
    console.log("MySQL Connected ✅");
  }
});


// ================= REGISTER API =================
app.post("/register", (req, res) => {
  const { name, email, password } = req.body;

  const sql = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";

  db.query(sql, [name, email, password], (err, result) => {
    if (err) {
      console.log(err);
      res.send("Error inserting data ❌");
    } else {
      res.send("User Registered Successfully ✅");
    }
  });
});


// ================= LOGIN API =================
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email=? AND password=?";

  db.query(sql, [email, password], (err, result) => {
    if (err) {
      console.log(err);
      res.send({ success: false });
    } else {
      if (result.length > 0) {
        res.send({ success: true });
      } else {
        res.send({ success: false });
      }
    }
  });
});


// 6. Start server
app.listen(5000, () => {
  console.log("Server running on port 5000 🚀");
});