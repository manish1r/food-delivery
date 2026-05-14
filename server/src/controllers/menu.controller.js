// import { pool } from "../config/db.js";

// // Get all menu items for a restaurant
// export async function getMenuByRestaurant(req, res) {
//   try {
//     const { restaurant_id } = req.params;
//     const sql = "SELECT * FROM menu WHERE restaurant_id = ?";
//     const [rows] = await pool.query(sql, [restaurant_id]);

//     if (rows.length === 0) {
//       return res.status(404).json({ message: "No menu items found for this restaurant" });
//     }

//     res.json(rows);
//   } catch (err) {
//     console.error("Error fetching menu:", err);
//     res.status(500).json({ error: "Database error occurred" });
//   }
// }

// // Add a new menu item
// export async function addMenuItem(req, res) {
//   try {
//     const { restaurant_id, name, price, description } = req.body;
//     console.log("Adding menu item RID:",restaurant_id," item name:",name," price:",price," des:",description);
//     if (!restaurant_id || !name || !price) {
//       return res.status(400).json({ error: "Missing required fields" });
//     }

//     const sql =
//       "INSERT INTO menu (restaurant_id, item_name, price, description) VALUES (?, ?, ?, ?)";
//     const [result] = await pool.query(sql,[restaurant_id,name,price,description || "",]);

//     console.log("✅ New menu item added:", result.insertId);
//     res.status(201).json({
//       message: "Menu item added successfully",
//       id: result.insertId,
//     });
//   } catch (err) {
//     console.error("Error adding menu item:", err);
//     res.status(500).json({ error: "Database error occurred" });
//   }
// }

// // Update a menu item
// export async function updateMenuItem(req, res) {
//   try {
//     const { id } = req.params;
//     const { item_name, price, description } = req.body;

//     const sql =
//       "UPDATE menu SET item_name = ?, price = ?, description = ? WHERE id = ?";
//     const [result] = await pool.query(sql, [
//       item_name,
//       price,
//       description,
//       id,
//     ]);

//     if (result.affectedRows === 0) {
//       return res.status(404).json({ message: "Menu item not found" });
//     }

//     res.json({ message: "Menu item updated successfully" });
//   } catch (err) {
//     console.error("Error updating menu item:", err);
//     res.status(500).json({ error: "Database error occurred" });
//   }
// }

// // Delete a menu item
// export async function deleteMenuItem(req, res) {
//   try {
//     const { id } = req.params;
//     const sql = "DELETE FROM menu WHERE id = ?";
//     const [result] = await pool.query(sql, [id]);

//     if (result.affectedRows === 0) {
//       return res.status(404).json({ message: "Menu item not found" });
//     }

//     res.json({ message: "Menu item deleted successfully" });
//   } catch (err) {
//     console.error("Error deleting menu item:", err);
//     res.status(500).json({ error: "Database error occurred" });
//   }
// }
import { pool } from "../config/db.js";

// ============================
// 🟢 GET MENU BY RESTAURANT
// ============================
export async function getMenuByRestaurant(req, res) {
  try {
    const { restaurant_id } = req.params;
    const sql = "SELECT * FROM menu WHERE restaurant_id = ?";
    const [rows] = await pool.query(sql, [restaurant_id]);

    if (rows.length === 0) {
      return res.status(404).json({ message: "No menu items found for this restaurant" });
    }

    res.json(rows);
  } catch (err) {
    console.error("Error fetching menu:", err);
    res.status(500).json({ error: "Database error occurred" });
  }
}

// ============================
// 🟢 ADD MENU ITEM
// ============================
export async function addMenuItem(req, res) {
  try {
    const { restaurant_id, name, price, description } = req.body;
    console.log("Adding menu item RID:", restaurant_id, " item:", name, " price:", price);

    if (!restaurant_id || !name || !price) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const sql =
      "INSERT INTO menu (restaurant_id, item_name, price, description) VALUES (?, ?, ?, ?)";
    const [result] = await pool.query(sql, [restaurant_id, name, price, description || ""]);

    console.log("✅ New menu item added:", result.insertId);
    res.status(201).json({
      message: "Menu item added successfully",
      id: result.insertId,
    });
  } catch (err) {
    console.error("Error adding menu item:", err);
    res.status(500).json({ error: "Database error occurred" });
  }
}

// ============================
// 🟢 UPDATE MENU ITEM
// ============================
export async function updateMenuItem(req, res) {
  try {
    const { id } = req.params;
    const { item_name, price, description } = req.body;

    const sql = "UPDATE menu SET item_name = ?, price = ?, description = ? WHERE id = ?";
    const [result] = await pool.query(sql, [item_name, price, description, id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Menu item not found" });
    }

    res.json({ message: "Menu item updated successfully" });
  } catch (err) {
    console.error("Error updating menu item:", err);
    res.status(500).json({ error: "Database error occurred" });
  }
}

// ============================
// 🟢 DELETE MENU ITEM
// ============================
export async function deleteMenuItem(req, res) {
  try {
    const { id } = req.params;
    const sql = "DELETE FROM menu WHERE id = ?";
    const [result] = await pool.query(sql, [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Menu item not found" });
    }

    res.json({ message: "Menu item deleted successfully" });
  } catch (err) {
    console.error("Error deleting menu item:", err);
    res.status(500).json({ error: "Database error occurred" });
  }
}
