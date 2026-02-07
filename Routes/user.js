const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../Models/User");
const isAuth = require("../Middleware/isAuth");
const Order = require("../Models/Order");

const Route = express.Router();

// User Registration
Route.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    User.findOne({ email: email }).then((user) => {
      if (user) {
        res.status(409).json({ message: "Email déja utilisé" });
      } else {
        bcrypt.genSalt(10, function (err, salt) {
          if (err) throw err;
          bcrypt.hash(password, salt, async (err, cryptedPasswrord) => {
            if (err) throw err;
            await User.create({
              name,
              email,
              password: cryptedPasswrord,
            });
            res.status(201).json({ message: "Utilisateur crée" });
          });
        });
      }
    });
  } catch (error) {
    res.status(500).json({ message: error });
  }
});

//  User Login
Route.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    User.findOne({ email: email }).then((user) => {
      if (user) {
        bcrypt.compare(password, user.password, function (err, result) {
          if (err) throw err;
          if (result) {
            jwt.sign(
              {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
              },
              process.env.JWT_SECRET,
              { expiresIn: "24h" },
              (err, token) => {
                if (err) throw err;
                res.status(200).json({
                  message: "Authentification réussie",
                  data: token,
                  role: user.role,
                });
              },
            );
          } else {
            res.status(401).json({ message: "Mot de passe incorrect" });
          }
        });
      } else {
        res.status(404).json({ message: "Utilisateur non trouvé" });
      }
    });
  } catch (error) {
    res.status(500).json({ message: error });
  }
});

// 🔹 GET CURRENT USER ORDERS
Route.get("/orders", isAuth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({
      createdAt: -1,
    });

    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Error fetching orders" });
  }
});

module.exports = Route;
