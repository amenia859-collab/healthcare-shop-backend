const express = require("express");
const Route = express.Router();
const nodemailer = require("nodemailer");

Route.post("/", async (req, res) => {
  try {
    const { message, email, name } = req.body;

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.ADMIN_EMAIL,
        pass: process.env.ADMIN_EMAIL_PASSWORD,
      },
    });

    const mailOptions = {
      from: email,
      to: process.env.EMAIL_USER, // your email (admin)
      subject: "New Reclamation from Website",
      html: `
        <h3>New customer reclamation</h3>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Message:</b></p>
        <p>${message}</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    res.json({ msg: "Email sent successfully" });
  } catch (err) {
    console.log(err);
    res.status(500).json("Error sending email");
  }
});

module.exports = Route;
