import mysql from "mysql2/promise"; // ✅ use the promise-based API

export const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "manish@832#",
  database: "food_delivery",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// ✅ Optional: test connection once when server starts
try {
  const connection = await pool.getConnection();
  console.log("✅ Connected to MySQL");
  connection.release();
} catch (err) {
  console.error("❌ Database connection failed:", err);
}
