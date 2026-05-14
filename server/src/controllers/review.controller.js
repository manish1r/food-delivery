import { pool } from "../config/db.js";

// Get reviews for a restaurant
export async function getReviewsByRestaurant(req, res) {
  try {
    const { restaurant_id } = req.params;
    console.log("Fetching reviews for restaurant:", restaurant_id);

    const sql = "SELECT * FROM reviews WHERE restaurant_id = ?";
    const [rows] = await pool.query(sql, [restaurant_id]);

    if (rows.length === 0) {
      return res.status(404).json({ message: "No reviews found for this restaurant" });
    }

    console.log("✅ Reviews fetched:", rows.length);
    res.json(rows);
  } catch (err) {
    console.error("Error fetching reviews:", err);
    res.status(500).json({ error: "Database error occurred" });
  }
}

// Add a new review
export async function addReview(req, res) {
  try {
    const { restaurant_id, user_id, rating, comment } = req.body;

    // 🧩 Get the user's name from the users table
    const [rows] = await pool.query("SELECT name FROM users WHERE id = ?", [user_id]);

    if (rows.length === 0) {
      return res.status(404).json({ error: "User not found" });
    }

    const user_name = rows[0].name;

    console.log("Adding review → rid:", restaurant_id, " user:", user_name, " rating:", rating);

    // 🧩 Validate required fields
    if (!restaurant_id || !user_name || !rating) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // 🧩 Insert review
    const [result] = await pool.query(
      "INSERT INTO reviews (restaurant_id, user_name, rating, comment) VALUES (?, ?, ?, ?)",
      [restaurant_id, user_name, rating, comment]
    );

    if (result.affectedRows === 1) {
      console.log("✅ Review added successfully with id:", result.insertId);
      res.json({ message: "Review added successfully", review_id: result.insertId });
    } else {
      res.status(400).json({ message: "Failed to add review" });
    }
  } catch (err) {
    console.error("❌ Error adding review:", err);
    res.status(500).json({ error: "Database error occurred" });
  }
}


// Update review
export async function updateReview(req, res) {
  try {
    const { id } = req.params;
    const { rating, comment } = req.body;

    const sql = "UPDATE reviews SET rating = ?, comment = ? WHERE id = ?";
    const [result] = await pool.query(sql, [rating, comment, id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Review not found" });
    }

    console.log("✅ Review updated:", id);
    res.json({ message: "Review updated successfully" });
  } catch (err) {
    console.error("Error updating review:", err);
    res.status(500).json({ error: "Database error occurred" });
  }
}

// Delete review
export async function deleteReview(req, res) {
  try {
    const { id } = req.params;
    const sql = "DELETE FROM reviews WHERE id = ?";
    const [result] = await pool.query(sql, [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Review not found" });
    }

    console.log("🗑️ Review deleted:", id);
    res.json({ message: "Review deleted successfully" });
  } catch (err) {
    console.error("Error deleting review:", err);
    res.status(500).json({ error: "Database error occurred" });
  }
}
