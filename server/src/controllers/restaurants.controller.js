// import { pool } from "../config/db.js";

// // Get all restaurants
// export async function getAllRestaurants(req, res) {
//   try {
//     const [rows] = await pool.query("SELECT * FROM restaurants");

//     if (rows.length === 0) {
//       return res.status(404).json({ message: "No restaurants found" });
//     }

//     console.log("✅ Restaurants fetched:", rows.length);
//     res.json(rows);
//   } catch (err) {
//     console.error("Error fetching restaurants:", err);
//     res.status(500).json({ error: "Failed to fetch restaurants" });
//   }
// }

// // Get single restaurant by ID
// export async function getRestaurantById(req, res) {
//   try {
//     const { id } = req.params;
//     console.log("Fetching restaurant by ID:", id);

//     const [rows] = await pool.query("SELECT * FROM restaurants WHERE id = ?", [id]);

//     if (rows.length === 0) {
//       return res.status(404).json({ error: "Restaurant not found" });
//     }

//     res.json(rows[0]);
//   } catch (err) {
//     console.error("Error fetching restaurant by ID:", err);
//     res.status(500).json({ error: "Failed to fetch restaurant" });
//   }
// }

// // Add new restaurant
// export async function addRestaurant(req, res) {
//   try {
//     const { name, cuisine, description } = req.body;
//     const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;
//     const userId = req.user?.id || req.user?.userId || null;

//     if (!name || !cuisine || !description || !userId) {
//       return res.status(400).json({ error: "Missing required fields" });
//     }

//     const sql =
//       "INSERT INTO restaurants (name, cuisine, description, image_url, created_by) VALUES (?, ?, ?, ?, ?)";
//     const [result] = await pool.query(sql, [name, cuisine, description, imageUrl, userId]);

//     if (result.affectedRows === 1) {
//       console.log("✅ Restaurant added:", result.insertId);
//       res.status(201).json({ message: "Restaurant added successfully", restaurant_id: result.insertId });
//     } else {
//       res.status(400).json({ error: "Failed to add restaurant" });
//     }
//   } catch (err) {
//     console.error("Error adding restaurant:", err);
//     res.status(500).json({ error: "Database error occurred" });
//   }
// }

// // Update restaurant details
// export async function updateRestaurant(req, res) {
//   try {
//     const { id } = req.params;
//     const { name, cuisine, description } = req.body;
//     const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;

//     const sql = `
//       UPDATE restaurants
//       SET
//         name = COALESCE(?, name),
//         cuisine = COALESCE(?, cuisine),
//         description = COALESCE(?, description),
//         image_url = COALESCE(?, image_url)
//       WHERE id = ?`;

//     const [result] = await pool.query(sql, [name, cuisine, description, imageUrl, id]);

//     if (result.affectedRows === 0) {
//       return res.status(404).json({ error: "Restaurant not found" });
//     }

//     res.json({ message: "Restaurant updated successfully" });
//   } catch (err) {
//     console.error("Error updating restaurant:", err);
//     res.status(500).json({ error: "Failed to update restaurant" });
//   }
// }

// // Delete restaurant
// export async function deleteRestaurant(req, res) {
//   try {
//     const { id } = req.params;

//     const [result] = await pool.query("DELETE FROM restaurants WHERE id = ?", [id]);

//     if (result.affectedRows === 0) {
//       return res.status(404).json({ message: "Restaurant not found" });
//     }

//     res.json({ message: "Restaurant deleted successfully" });
//   } catch (err) {
//     console.error("Error deleting restaurant:", err);
//     res.status(500).json({ error: "Failed to delete restaurant" });
//   }
// }
import { pool } from "../config/db.js";

// ============================
// 🟢 GET ALL RESTAURANTS
// ============================
export async function getAllRestaurants(req, res) {
  try {
    const [rows] = await pool.query("SELECT * FROM restaurants");

    if (rows.length === 0) {
      return res.status(404).json({ message: "No restaurants found" });
    }

    console.log("✅ Restaurants fetched:", rows.length);
    res.json(rows);
  } catch (err) {
    console.error("Error fetching restaurants:", err);
    res.status(500).json({ error: "Failed to fetch restaurants" });
  }
}

// ============================
// 🟢 GET SINGLE RESTAURANT BY ID
// ============================
export async function getRestaurantById(req, res) {
  try {
    const { id } = req.params;
    console.log("Fetching restaurant by ID:", id);

    const [rows] = await pool.query("SELECT * FROM restaurants WHERE id = ?", [id]);

    if (rows.length === 0) {
      return res.status(404).json({ error: "Restaurant not found" });
    }

    res.json(rows[0]);
  } catch (err) {
    console.error("Error fetching restaurant by ID:", err);
    res.status(500).json({ error: "Failed to fetch restaurant" });
  }
}

// ============================
// 🟢 ADD NEW RESTAURANT
// ============================
export async function addRestaurant(req, res) {
  try {
    const { name, cuisine, description } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;
    const userId = req.user?.id || req.user?.userId || null;

    if (!name || !cuisine || !description || !userId) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const sql =
      "INSERT INTO restaurants (name, cuisine, description, image_url, created_by) VALUES (?, ?, ?, ?, ?)";
    const [result] = await pool.query(sql, [name, cuisine, description, imageUrl, userId]);

    if (result.affectedRows === 1) {
      console.log("✅ Restaurant added:", result.insertId);
      res.status(201).json({
        message: "Restaurant added successfully",
        restaurant_id: result.insertId,
      });
    } else {
      res.status(400).json({ error: "Failed to add restaurant" });
    }
  } catch (err) {
    console.error("Error adding restaurant:", err);
    res.status(500).json({ error: "Database error occurred" });
  }
}

// ============================
// 🟢 UPDATE RESTAURANT
// ============================
export async function updateRestaurant(req, res) {
  try {
    const { id } = req.params;
    const { name, cuisine, description } = req.body;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;

    const sql = `
      UPDATE restaurants
      SET
        name = COALESCE(?, name),
        cuisine = COALESCE(?, cuisine),
        description = COALESCE(?, description),
        image_url = COALESCE(?, image_url)
      WHERE id = ?`;

    const [result] = await pool.query(sql, [name, cuisine, description, imageUrl, id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Restaurant not found" });
    }

    res.json({ message: "Restaurant updated successfully" });
  } catch (err) {
    console.error("Error updating restaurant:", err);
    res.status(500).json({ error: "Failed to update restaurant" });
  }
}

// ============================
// 🟢 DELETE RESTAURANT
// ============================
export async function deleteRestaurant(req, res) {
  try {
    const { id } = req.params;

    const [result] = await pool.query("DELETE FROM restaurants WHERE id = ?", [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Restaurant not found" });
    }

    res.json({ message: "Restaurant deleted successfully" });
  } catch (err) {
    console.error("Error deleting restaurant:", err);
    res.status(500).json({ error: "Failed to delete restaurant" });
  }
}
