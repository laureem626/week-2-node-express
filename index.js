const express = require("express");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware for JSON parsing
app.use(express.json());

// Custom middleware (BONUS)
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Serve static HTML
app.use(express.static("public"));

// GET /
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// POST /user
app.post("/user", (req, res) => {
  const { name, email } = req.body;

  // Error handling
  if (!name || !email) {
    return res.status(400).json({
      error: "Name and email are required",
    });
  }

  res.send(`Hello ${name}!`);
});

// GET /user/:id
app.get("/user/:id", (req, res) => {
  const id = req.params.id;

  res.send(`User ${id} profile`);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});