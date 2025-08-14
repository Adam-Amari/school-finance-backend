import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import transactionRoutes from "./routes/transactionRoutes.js";
import authRoutes from "./routes/authRoutes.js"; // ✅ Import auth routes

dotenv.config();

const app = express();

// ✅ Middleware
app.use(cors());
app.use(express.json()); // Parse incoming JSON

// ✅ MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("❌ MongoDB Connection Error:", err));

// ✅ Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// ✅ Link routes
app.use("/api/transactions", transactionRoutes);
app.use("/api/auth", authRoutes); // 🔗 Link auth routes

// ✅ Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
