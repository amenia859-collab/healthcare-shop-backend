const express = require("express");
const Reclamation = require("../Models/Reclamation");
const isAuth = require("../Middleware/isAuth");
const sendEmail = require("../utils/email-sender");

const Route = express.Router();

Route.post("/", isAuth, async (req, res) => {
  const { subject, message } = req.body;

  if (!message) {
    return res.status(400).json({ message: "Message required" });
  }

  const reclamation = await Reclamation.create({
    user: req.user.id,
    subject,
    message,
  });

  await sendEmail(
    `📩 New Reclamation: ${subject}`,
    `User ID: ${req.user.id}\n\nMessage:\n${message}`,
  );

  res.status(201).json({ message: "Reclamation sent successfully" });
});

module.exports = Route;
