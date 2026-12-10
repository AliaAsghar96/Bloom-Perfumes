
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");

const productRoutes = require("./routes/productRoutes");

const orderRoutes = require("./routes/orderRoutes");
const newsletterRoutes = require("./routes/newsletterRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/products", productRoutes);

app.use("/api/orders", orderRoutes);
app.use("/api/newsletter", newsletterRoutes);

// Serve frontend files and images
app.use(express.static(path.join(__dirname, "Folder", "frontend")));

// MongoDB Connection
const uri = process.env.MONGO_URI;

if (uri) {
  try {
    new URL(uri);

    mongoose.connect(uri)
      .then(() => {
        console.log("Connected to MongoDB Atlas!");
      })
      .catch((err) => {
        console.log("MongoDB Connection Error:", err.message);
      });

  } catch (error) {
    console.log("Invalid MongoDB URI:", error.message);
  }
} else {
  console.log("MONGO_URI is missing. Check your .env file.");
}

// Home Route
app.get("/", (req, res) => {
  res.send("Bloom Perfumes Server is running!");
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
