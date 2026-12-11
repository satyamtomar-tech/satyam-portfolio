
const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const nodemailer = require("nodemailer");

const app = express();

app.use(cors({
  origin: [
    "http://localhost:3000",
    "https://satyam-portfolio-jade.vercel.app"
  ]
}));

app.use(express.json({ limit: "20kb" }));

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

app.post("/api/contact", async (req, res) => {
  const { name, email, service, details } = req.body || {};

  if (![name, email, service, details].every(
    (v) => typeof v === "string" && v.trim()
  )) {
    return res.status(400).json({
      error: "All fields are required"
    });
  }

  const entry = {
    name,
    email,
    service,
    details,
    date: new Date().toISOString()
  };

  try {
    await transporter.sendMail({
      from: `"Satyam Portfolio" <${process.env.SMTP_USER}>`,
      to: process.env.SMTP_USER,
      replyTo: email,
      subject: `New Portfolio Enquiry - ${service}`,
      text: `
Name: ${name}
Email: ${email}
Service: ${service}

Project Details:
${details}
      `
    });

    fs.appendFileSync(
      path.join(__dirname, "messages.txt"),
      JSON.stringify(entry) + "\n"
    );

    res.json({ ok: true });

  } catch (error) {
    console.error("Email sending failed:", error.message);

    res.status(500).json({
      error: "Message could not be sent. Please try again."
    });
  }
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
