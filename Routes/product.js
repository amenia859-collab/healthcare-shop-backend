const express = require("express");
const Route = express.Router();
const Product = require("../Models/Product");
const isAuth = require("../Middleware/isAuth");
const isAdmin = require("../Middleware/isAdmin");

// GET ALL PRODUCTS
Route.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
//  GET SINGLE PRODUCT BY ID
Route.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (err) {
    res.status(400).json({ message: "Invalid ID" });
  }
});

// 🔒 ADMIN — DELETE PRODUCT
Route.delete("/:id", isAuth, isAdmin, async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted" });
  } catch (err) {
    res.status(404).json({ message: "Product not found" });
  }
});

// 🔒 ADMIN — UPDATE PRODUCT
Route.put("/:id", isAuth, isAdmin, async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(updated);
  } catch (err) {
    res.status(404).json({ message: "Product not found" });
  }
});

// 🔒 ADMIN — ADD PRODUCT
Route.post("/", isAuth, isAdmin, async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = Route;
