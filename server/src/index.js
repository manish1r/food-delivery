// import dotenv from 'dotenv';
// import app from './app.js';

// dotenv.config();
// const PORT = process.env.PORT || 4000;

// app.listen(PORT, () => {
//   console.log(`✅ Server running on http://localhost:${PORT}`);
// });
// src/server.js// src/index.js
import { pool } from "./config/db.js";
import app from "./app.js";

const PORT = 4000;

app.get("/db-check", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT NOW() AS now");
    res.json({ message: "Database connected!", time: rows[0].now });
  } catch (error) {
    console.error("DB connection failed:", error);
    res.status(500).json({ error: "Database connection failed" });
  }
});

app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
