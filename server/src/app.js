// import express from "express";
// import cors from "cors";
// import authRoutes from "./routes/auth.routes.js";
// import restaurantRoutes from "./routes/restaurants.routes.js";
// import menuRoutes from "./routes/menu.routes.js"; // ✅ include .js
// import reviewRoutes from "./routes/review.routes.js";
// import orderRoutes from "./routes/orderRoutes.js";

// const app = express();

// app.use(cors());
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // serve uploaded images statically
// app.use("/uploads", express.static("uploads"));

// // API routes
// app.use("/api/auth", authRoutes);
// app.use("/api/restaurants", restaurantRoutes);
// app.use("/api/menu", menuRoutes);
// app.use("/api/reviews", reviewRoutes);
// app.use("/api/orders", orderRoutes); 

// app.get("/", (req, res) => res.send("🍽️ Food Delivery API running"));

// export default app;
import express from "express";
import cors from "cors";

// ✅ Route imports
import authRoutes from "./routes/auth.routes.js";
import restaurantRoutes from "./routes/restaurants.routes.js";
import menuRoutes from "./routes/menu.routes.js";
import reviewRoutes from "./routes/review.routes.js";
import orderRoutes from "./routes/orderRoutes.js";

const app = express();

// ✅ Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ Serve uploaded images (static files)
app.use("/uploads", express.static("uploads"));

// ✅ API Routes
app.use("/api/auth", authRoutes);
app.use("/api/restaurants", restaurantRoutes);
app.use("/api/menu", menuRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/orders", orderRoutes);

// ✅ Default route
app.get("/", (req, res) => res.send("🍽️ Food Delivery API is running..."));

export default app;
