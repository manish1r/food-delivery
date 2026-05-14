// import bcrypt from "bcrypt";
// import jwt from "jsonwebtoken";
// import { pool } from "../config/db.js";
// import dotenv from "dotenv";

// dotenv.config();

// // ============================
// // 🟢 USER SIGNUP
// // ============================
// export async function signup(req, res) {
//   try {
//     const { name, email, password } = req.body;

//     if (!name || !email || !password) {
//       return res.status(400).json({ error: "All fields are required" });
//     }

//     // Check if user already exists
//     const [existing] = await pool.query("SELECT id FROM users WHERE email = ?", [email]);
//     if (existing.length > 0) {
//       return res.status(400).json({ error: "Email already registered" });
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);
//     const [result] = await pool.query(
//       "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)",
//       [name, email, hashedPassword]
//     );

//     if (result.affectedRows === 1) {
//       res.status(201).json({ message: "User registered successfully" });
//     } else {
//       res.status(400).json({ error: "Signup failed" });
//     }
//   } catch (err) {
//     console.error("Signup error:", err);
//     res.status(500).json({ error: "Internal server error during signup" });
//   }
// }

// // ============================
// // 🟢 USER LOGIN
// // ============================
// export async function login(req, res) {
//   try {
//     const { email, password } = req.body;

//     if (!email || !password) {
//       return res.status(400).json({ error: "Email and password are required" });
//     }

//     // Fetch user
//     const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
//     if (rows.length === 0) {
//       return res.status(400).json({ error: "Invalid email" });
//     }

//     const user = rows[0];
//     const isPasswordValid = await bcrypt.compare(password, user.password_hash);

//     if (!isPasswordValid) {
//       return res.status(400).json({ error: "Invalid password" });
//     }

//     // Generate JWT token
//     const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, {
//       expiresIn: "1d",
//     });

//     console.log("✅ Login success for:", user.email);

//     res.json({
//       message: "Login successful",
//       token,
//       user: { id: user.id, name: user.name, email: user.email },
//     });
//   } catch (err) {
//     console.error("Login error:", err);
//     res.status(500).json({ error: "Internal server error during login" });
//   }
// }
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { pool } from "../config/db.js";
import dotenv from "dotenv";

dotenv.config();

// ============================
// 🟢 USER SIGNUP
// ============================
export async function signup(req, res) {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // Check if user already exists
    const [existing] = await pool.query("SELECT id FROM users WHERE email = ?", [email]);
    if (existing.length > 0) {
      return res.status(400).json({ error: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const [result] = await pool.query(
      "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)",
      [name, email, hashedPassword]
    );

    if (result.affectedRows === 1) {
      res.status(201).json({ message: "User registered successfully" });
    } else {
      res.status(400).json({ error: "Signup failed" });
    }
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ error: "Internal server error during signup" });
  }
}

// ============================
// 🟢 USER LOGIN
// ============================
export async function login(req, res) {
  try {
    const { email, password } = req.body;
    console.log("Email ; ",email," pass="+password);
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    // Fetch user
    const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
    if (rows.length === 0) {
      return res.status(400).json({ error: "Invalid email" });
    }

    const user = rows[0];
    const isPasswordValid = await bcrypt.compare(password, user.password_hash);

    if (!isPasswordValid) {
      return res.status(400).json({ error: "Invalid password" });
    }

    // Generate JWT token
    console.log("user : ",user);
    const token = jwt.sign({ id: user.id, email: user.email },"123", {
      expiresIn: "1d",
    });

    console.log("✅ Login success for:", user.email);

    res.json({
      message: "Login successful",
      token,
      user: { id: user.id, name: user.name, email: user.email },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Internal server error during login" });
  }
}
