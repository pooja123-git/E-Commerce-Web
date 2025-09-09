const db = require("../config/db");

// Get all products
exports.getAllProducts = (req, res) => {
  db.query("SELECT * FROM products_list", (err, results) => {
    if (err) {
      console.error("Error fetching products:", err);
      return res.status(500).json({ error: "Database error" });
    }
    // Map database fields to frontend-friendly fields
    const products = results.map(p => ({
      id: p.id,
      name: p.product_name, // map product_name -> name
      image: p.image,
      price: Number(p.price)
    }));
    res.json(products);
  });
};

// Get product by ID
exports.getProductById = (req, res) => {
  db.query("SELECT * FROM products_list WHERE id = ?", [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.length === 0) return res.status(404).json({ error: "Product not found" });

    const product = {
      id: result[0].id,
      name: result[0].product_name,
      image: result[0].image,
      price: Number(result[0].price)
    };
    res.json(product);
  });
};

// Add a new product
exports.addProduct = (req, res) => {
  const { name, image, price } = req.body;
  if (!name || !price || !image) {
    return res.status(400).json({ error: "All fields are required" });
  }

  db.query(
    "INSERT INTO products_list (product_name, image, price) VALUES (?, ?, ?)",
    [name, image, price],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: result.insertId, name, image, price });
    }
  );
};

// Delete a product
exports.deleteProduct = (req, res) => {
  db.query("DELETE FROM products_list WHERE id = ?", [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ error: "Product not found" });
    res.json({ message: "Product deleted successfully" });
  });
};
