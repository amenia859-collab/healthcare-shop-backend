const express = require("express");
const User = require("../Models/User");
const Order = require("../Models/Order");
const Product = require("../Models/Product");
const isAuth = require("../Middleware/isAuth");
const isAdmin = require("../Middleware/isAdmin");

const Route = express.Router();

// DASHBOARD STATS
Route.get("/stats", isAuth, isAdmin, async (req, res) => {
  const users = await User.countDocuments();
  const orders = await Order.countDocuments();
  const products = await Product.countDocuments();

  res.json({ users, orders, products });
});

/* ADMIN: all users */
Route.get("/users", isAuth, isAdmin, async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
});

module.exports = Route;
