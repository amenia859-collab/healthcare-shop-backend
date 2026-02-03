const express = require("express");
const Order = require("../Models/Order");
const isAuth = require("../Middleware/isAuth");
const isAdmin = require("../Middleware/isAdmin");

const Route = express.Router();

// USER: create order
Route.post("/", isAuth, async (req, res) => {
  try {
    const { products, total, delivery } = req.body;

    if (
      !products ||
      !total ||
      !delivery?.nom ||
      !delivery?.prenom ||
      !delivery?.adresse ||
      !delivery?.telephone
    ) {
      return res.status(400).json({ message: "Missing order data" });
    }

    const order = await Order.create({
      user: req.user.id,
      products,
      total,
      delivery,
      paymentMethod: "cod",
    });
    res.status(201).json({ message: "Order placed successfully", order });
  } catch (err) {
    console.error("ORDER ERROR:", err);
    res.status(500).json({ message: err.message });
  }
});

// ADMIN: all orders
Route.get("/", isAuth, isAdmin, async (req, res) => {
  const orders = await Order.find()
    .populate("user", "email")
    .sort({ createdAt: -1 });

  res.json(orders);
});

module.exports = Route;
