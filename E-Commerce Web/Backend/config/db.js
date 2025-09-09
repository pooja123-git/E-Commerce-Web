const mysql = require("mysql2");

// Database connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Pooja@2024", // your MySQL password
  database: "products",
});

// Connect to DB
db.connect((err) => {
  if (err) {
    console.error("DB connection failed:", err.message);
    return;
  }
  console.log("Connected to MySQL database!");


  db.query("SELECT * FROM products_list", (err, results) => {
    if (err) {
      console.error("Error fetching products:", err.message);
    } else {
      console.log("Products from DB:", results);
    }
  });
});

module.exports = db;
