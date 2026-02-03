const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.ADMIN_EMAIL,
    pass: process.env.ADMIN_EMAIL_PASSWORD,
  },
});

module.exports = async (subject, text) => {
  if (!subject || !text) {
    throw new Error("Email subject or text missing");
  }

  await transporter.sendMail({
    from: `"HealthcareOutlet" <${process.env.ADMIN_EMAIL}>`,
    to: process.env.ADMIN_EMAIL,
    subject,
    text,
  });
};
