// backend/server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const pool = require("./db");

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || "change_me";

app.use(cors());
app.use(express.json());

// ---------- Helper: Auth middleware ----------
function auth(req, res, next) {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;

  if (!token) return res.status(401).json({ message: "No token provided" });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // { id, email }
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
}

// ---------- Health check ----------
app.get("/", (req, res) => {
  res.send("Smart USA Travel Planner backend is running 🚀");
});

// ---------- Auth: Register ----------
app.post("/api/register", async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password)
    return res.status(400).json({ message: "Name, email, password required" });

  try {
    const [existing] = await pool.query("SELECT id FROM users WHERE email = ?", [
      email
    ]);
    if (existing.length > 0)
      return res.status(400).json({ message: "Email already registered" });

    const hashed = await bcrypt.hash(password, 10);

    const [result] = await pool.query(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [name, email, hashed]
    );

    const userId = result.insertId;
    const token = jwt.sign({ id: userId, email }, JWT_SECRET, {
      expiresIn: "7d"
    });

    res.json({ token, user: { id: userId, name, email } });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ---------- Auth: Login ----------
app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ message: "Email and password required" });

  try {
    const [rows] = await pool.query(
      "SELECT id, name, email, password FROM users WHERE email = ?",
      [email]
    );
    if (rows.length === 0)
      return res.status(400).json({ message: "Invalid email or password" });

    const user = rows[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match)
      return res.status(400).json({ message: "Invalid email or password" });

    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, {
      expiresIn: "7d"
    });

    res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* =========================================================
   ✅ SAVED TRIPS (same endpoints as your FRONTEND)
   POST   /api/saved-trips
   GET    /api/saved-trips
   DELETE /api/saved-trips/:id
   ========================================================= */

// Save trip
app.post("/api/saved-trips", auth, async (req, res) => {
  const userId = req.user.id;

  // accept both total_cost and totalCost (frontend variations)
  const { destination, days, total_cost, totalCost } = req.body;
  const total = Number(total_cost ?? totalCost);

  if (!destination || !days || !Number.isFinite(total)) {
    return res
      .status(400)
      .json({ message: "destination, days, total_cost are required" });
  }

  try {
    const [result] = await pool.query(
      "INSERT INTO saved_trips (user_id, destination, days, total_cost) VALUES (?, ?, ?, ?)",
      [userId, destination, Number(days), total]
    );

    res.json({
      message: "Trip saved",
      id: result.insertId
    });
  } catch (err) {
    console.error("Save trip error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Get saved trips for logged-in user
app.get("/api/saved-trips", auth, async (req, res) => {
  const userId = req.user.id;

  try {
    const [rows] = await pool.query(
      "SELECT id, user_id, destination, days, total_cost, created_at FROM saved_trips WHERE user_id = ? ORDER BY created_at DESC",
      [userId]
    );
    res.json(rows);
  } catch (err) {
    console.error("Get saved trips error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Delete saved trip
app.delete("/api/saved-trips/:id", auth, async (req, res) => {
  const userId = req.user.id;
  const id = Number(req.params.id);

  if (!id) return res.status(400).json({ message: "Invalid id" });

  try {
    const [result] = await pool.query(
      "DELETE FROM saved_trips WHERE id = ? AND user_id = ?",
      [id, userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Trip not found" });
    }

    res.json({ message: "Trip deleted" });
  } catch (err) {
    console.error("Delete saved trip error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* =========================================================
   REVIEWS (keep your existing - but your frontend is local-only)
   If you want reviews in MySQL, frontend must call /api/reviews
   ========================================================= */

// Get reviews for destination
app.get("/api/reviews/:destination", async (req, res) => {
  const { destination } = req.params;

  try {
    const [rows] = await pool.query(
      "SELECT id, destination, name, rating, comment, created_at FROM reviews WHERE destination = ? ORDER BY created_at DESC",
      [destination]
    );
    res.json(rows);
  } catch (err) {
    console.error("Get reviews error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Add review
app.post("/api/reviews", async (req, res) => {
  const { destination, name, rating, comment } = req.body;

  if (!destination || !name || !rating || !comment) {
    return res
      .status(400)
      .json({ message: "destination, name, rating, comment required" });
  }

  try {
    await pool.query(
      "INSERT INTO reviews (destination, name, rating, comment) VALUES (?, ?, ?, ?)",
      [destination, name, Number(rating), comment]
    );
    res.json({ message: "Review saved" });
  } catch (err) {
    console.error("Add review error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ---------- Start server ----------
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
