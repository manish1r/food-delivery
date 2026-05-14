// import { pool } from "../config/db.js";

// // ============================
// // 🟢 GET ALL ORDERS
// // ============================
// export async function getAllOrders(req, res) {
//   try {
//     const sql = "SELECT * FROM orders";
//     console.log("Fetching all orders...");
//     const [rows] = await pool.query(sql);

//     if (rows.length === 0) {
//       return res.status(404).json({ message: "No orders found" });
//     }

//     console.log("✅ Orders fetched:", rows.length);
//     res.json(rows[0]);
//   } catch (err) {
//     console.error("Error fetching orders:", err);
//     res.status(500).json({ error: "Database error occurred" });
//   }
// }

// // ============================
// // 🟢 GET ORDER BY ID
// // ============================
// export async function getOrdersByUser(req, res) {
//   try {
//     const { user_id } = req.params;
//     console.log("UserId:",user_id);
//     const sql = "SELECT * FROM orders WHERE user_id = ?";
//     const [rows] = await pool.query(sql, [user_id]);
//     console.log("Rows:",rows);
//     if (rows.length === 0) {
//       return res.status(404).json({ message: "Order not found" });
//     }

//     res.json(rows);
//   } catch (err) {
//     console.error("Error fetching order:", err);
//     res.status(500).json({ error: "Database error occurred" });
//   }
// }

// // ============================
// // 🟢 CREATE NEW ORDER
// // ============================
// export async function placeOrder(req, res) {
//   try {
//     const { user_id, restaurant_id, total_amount, status } = req.body;

//     if (!user_id || !restaurant_id || !total_amount) {
//       return res.status(400).json({ error: "Missing required fields" });
//     }

//     const sql =
//       "INSERT INTO orders (user_id, restaurant_id, total_amount, status) VALUES (?, ?, ?, ?)";
//     const [result] = await pool.query(sql, [
//       user_id,
//       restaurant_id,
//       total_amount,
//       status || "Pending",
//     ]);

//     console.log("✅ Order created:", result.insertId);
//     res.status(201).json({
//       message: "Order created successfully",
//       orderId: result.insertId,
//     });
//   } catch (err) {
//     console.error("Error creating order:", err);
//     res.status(500).json({ error: "Database error occurred" });
//   }
// }

// // ============================
// // 🟢 UPDATE ORDER STATUS
// // ============================
// export async function updateOrderStatus(req, res) {
//   try {
//     const { id } = req.params;
//     const { status } = req.body;

//     if (!status) {
//       return res.status(400).json({ error: "Status is required" });
//     }

//     const sql = "UPDATE orders SET status = ? WHERE id = ?";
//     const [result] = await pool.query(sql, [status, id]);

//     if (result.affectedRows === 0) {
//       return res.status(404).json({ message: "Order not found" });
//     }

//     console.log("✅ Order status updated:", id, "→", status);
//     res.json({ message: "Order status updated successfully" });
//   } catch (err) {
//     console.error("Error updating order status:", err);
//     res.status(500).json({ error: "Database error occurred" });
//   }
// }

// // ============================
// // 🟢 DELETE ORDER
// // ============================
// export async function deleteOrder(req, res) {
//   try {
//     const { id } = req.params;
//     const sql = "DELETE FROM orders WHERE id = ?";
//     const [result] = await pool.query(sql, [id]);

//     if (result.affectedRows === 0) {
//       return res.status(404).json({ message: "Order not found" });
//     }

//     console.log("🗑️ Order deleted:", id);
//     res.json({ message: "Order deleted successfully" });
//   } catch (err) {
//     console.error("Error deleting order:", err);
//     res.status(500).json({ error: "Database error occurred" });
//   }
// }
import { pool } from "../config/db.js";

// ============================
// 🟢 GET ALL ORDERS
// ============================
export async function getAllOrders(req, res) {
  try {
    const sql = "SELECT * FROM orders";
    console.log("Fetching all orders...");
    const [rows] = await pool.query(sql);

    if (rows.length === 0) {
      return res.status(404).json({ message: "No orders found" });
    }

    console.log("✅ Orders fetched:", rows.length);
    res.json(rows[0]);
  } catch (err) {
    console.error("Error fetching orders:", err);
    res.status(500).json({ error: "Database error occurred" });
  }
}

// ============================
// 🟢 GET ORDER BY ID
// ============================
export async function getOrdersByUser(req, res) {
  try {
    const { user_id } = req.params;
    console.log("UserId:",user_id);
    const sql = "SELECT * FROM orders WHERE user_id = ?";
    const [rows] = await pool.query(sql, [user_id]);
    console.log("Rows:",rows);
    if (rows.length === 0) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json(rows);
  } catch (err) {
    console.error("Error fetching order:", err);
    res.status(500).json({ error: "Database error occurred" });
  }
}

// ============================
// 🟢 CREATE NEW ORDER
// ============================
export async function placeOrder(req, res) {
  try {
    const { user_id, restaurant_id, total_amount, status, items } = req.body;

    // Validate input
    if (!user_id || !restaurant_id || !total_amount || !items) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // Ensure items is a valid array
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: "Items must be a non-empty array" });
    }

    // Insert into orders with JSON data
    const sql = `
      INSERT INTO orders (user_id, restaurant_id, total_amount, status, items)
      VALUES (?, ?, ?, ?, ?)
    `;
    const [result] = await pool.query(sql, [
      user_id,
      restaurant_id,
      total_amount,
      status || "pending",
      JSON.stringify(items),
    ]);

    console.log("✅ Order created:", result.insertId);

    res.status(201).json({
      message: "Order created successfully",
      orderId: result.insertId,
      items,
    });
  } catch (err) {
    console.error("❌ Error creating order:", err);
    res.status(500).json({ error: "Database error occurred" });
  }
}

// ============================
// 🟢 UPDATE ORDER STATUS
// ============================
export async function updateOrderStatus(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ error: "Status is required" });
    }

    const sql = "UPDATE orders SET status = ? WHERE id = ?";
    const [result] = await pool.query(sql, [status, id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Order not found" });
    }

    console.log("✅ Order status updated:", id, "→", status);
    res.json({ message: "Order status updated successfully" });
  } catch (err) {
    console.error("Error updating order status:", err);
    res.status(500).json({ error: "Database error occurred" });
  }
}

// ============================
// 🟢 DELETE ORDER
// ============================
export async function deleteOrder(req, res) {
  try {
    const { id } = req.params;
    const sql = "DELETE FROM orders WHERE id = ?";
    const [result] = await pool.query(sql, [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Order not found" });
    }

    console.log("🗑️ Order deleted:", id);
    res.json({ message: "Order deleted successfully" });
  } catch (err) {
    console.error("Error deleting order:", err);
    res.status(500).json({ error: "Database error occurred" });
  }
}
