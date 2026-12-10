const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json({ limit: "20kb" }));

app.post("/api/contact", (req, res) => {
  const { name, email, service, details } = req.body || {};
  if (![name, email, service, details].every((v) => typeof v === "string" && v.trim())) {
    return res.status(400).json({ error: "All fields are required" });
  }
  const entry = { name, email, service, details, date: new Date().toISOString() };
  fs.appendFileSync("messages.txt", JSON.stringify(entry) + "\n");
  res.json({ ok: true });
});

app.listen(4000, () => console.log("Server: http://localhost:4000"));
