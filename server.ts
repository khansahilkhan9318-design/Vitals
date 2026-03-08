import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import { GoogleGenAI } from "@google/genai";
import path from "path";
import fs from "fs";

const db = new Database("zyvaa.db");

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT UNIQUE
  );

  CREATE TABLE IF NOT EXISTS health_profiles (
    user_id INTEGER PRIMARY KEY,
    age INTEGER,
    gender TEXT,
    height REAL,
    weight REAL,
    bmi REAL,
    conditions TEXT, -- JSON array
    allergies TEXT, -- JSON array
    dietary_restrictions TEXT, -- JSON array
    FOREIGN KEY(user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS biomarkers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    marker_name TEXT,
    value REAL,
    unit TEXT,
    recorded_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS food_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    food_name TEXT,
    calories REAL,
    macros TEXT, -- JSON object
    score INTEGER,
    reasoning TEXT,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );
`);

// Seed initial user if not exists
const seedUser = db.prepare("INSERT OR IGNORE INTO users (name, email) VALUES (?, ?)").run("Demo User", "demo@zyvaa.ai");
const userId = 1; // Default for demo

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '50mb' }));

  // AI Service Helper
  const getAI = () => new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  // API Routes
  app.get("/api/profile", (req, res) => {
    const profile = db.prepare("SELECT * FROM health_profiles WHERE user_id = ?").get(userId);
    const biomarkers = db.prepare("SELECT * FROM biomarkers WHERE user_id = ? ORDER BY recorded_at DESC").all(userId);
    res.json({ profile, biomarkers });
  });

  app.post("/api/profile", (req, res) => {
    const { age, gender, height, weight, conditions, allergies, dietary_restrictions } = req.body;
    const bmi = weight / ((height / 100) ** 2);
    
    db.prepare(`
      INSERT OR REPLACE INTO health_profiles 
      (user_id, age, gender, height, weight, bmi, conditions, allergies, dietary_restrictions)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(userId, age, gender, height, weight, bmi, JSON.stringify(conditions), JSON.stringify(allergies), JSON.stringify(dietary_restrictions));
    
    res.json({ success: true, bmi });
  });

  app.post("/api/analyze-report", async (req, res) => {
    const { markers } = req.body;
    
    try {
      const insert = db.prepare("INSERT INTO biomarkers (user_id, marker_name, value, unit) VALUES (?, ?, ?, ?)");
      const transaction = db.transaction((data) => {
        for (const m of data) {
          insert.run(userId, m.marker_name, m.value, m.unit);
        }
      });
      transaction(markers);

      res.json({ success: true });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to save report data" });
    }
  });

  app.post("/api/log-food", async (req, res) => {
    const { food_name, calories, macros, score, reasoning } = req.body;
    
    try {
      db.prepare(`
        INSERT INTO food_logs (user_id, food_name, calories, macros, score, reasoning)
        VALUES (?, ?, ?, ?, ?, ?)
      `).run(userId, food_name, calories, JSON.stringify(macros), score, reasoning);

      res.json({ success: true });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to log food" });
    }
  });

  app.get("/api/logs", (req, res) => {
    const logs = db.prepare("SELECT * FROM food_logs WHERE user_id = ? ORDER BY timestamp DESC").all(userId);
    res.json(logs.map(l => ({ ...l, macros: JSON.parse(l.macros) })));
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static("dist"));
    app.get("*", (req, res) => res.sendFile(path.resolve("dist/index.html")));
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`ZYVAA AI Server running on http://localhost:${PORT}`);
  });
}

startServer();
