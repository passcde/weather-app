const express = require("express");
const path = require("path");
const db = require("./utils/database");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.static(__dirname));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// POST: save message
app.post("/add", (req, res) => {
  const text = req.body.message;
  if (!text) return res.status(400).json({ error: "Message required" });

  db.prepare("INSERT INTO messages (text) VALUES (?)").run(text);
  res.json({ success: true, message: text });
});

// GET: fetch all messages
app.get("/messages", (req, res) => {
  const rows = db.prepare("SELECT * FROM messages").all();
  res.json(rows);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

