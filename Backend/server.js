
const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(cors({
  origin: [
    "http://localhost:3000",
    "https://satyam-portfolio-jade.vercel.app"
  ]
}));

app.use(express.json({ limit: "20kb" }));

app.post("/api/contact", (req, res) => {
  const { name, email, service, details } = req.body || {};

  if (![name, email, service, details].every(
    (v) => typeof v === "string" && v.trim()
  )) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const entry = {
    name,
    email,
    service,
    details,
    date: new Date().toISOString()
  };

  fs.appendFileSync(
    path.join(__dirname, "messages.txt"),
    JSON.stringify(entry) + "\n"
  );

  res.json({ ok: true });
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

