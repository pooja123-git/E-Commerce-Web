const express = require("express");
const cors = require("cors");
const db = require("./config/db"); 
const productRoutes = require("./routers/router");

const app = express(); 

app.use(cors());       
app.use(express.json());

app.use("/products", productRoutes);

app.get("/cart", (req, res) => {
  db.query("SELECT * FROM cart_icon", (err, result) => {
    if (err) {
      console.error("Error fetching cart:", err);
      return res.status(500).send("DB Error");
    }
    res.json(result);
  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
