import express from "express";
import Transaction from "../models/Transaction.js";
import verifyToken from "../middleware/authMiddleware.js"; // ✅ Import middleware

const router = express.Router();

// ✅ Get all transactions (Protected)
router.get("/", verifyToken, async (req, res) => {
  try {
    // Only get transactions for the logged-in user
    const transactions = await Transaction.find({ userId: req.user.id });
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ Add a new transaction (Protected)
router.post("/", verifyToken, async (req, res) => {
  const { title, amount, type } = req.body;
  try {
    const transaction = new Transaction({
      title,
      amount,
      type,
      userId: req.user.id, // link transaction to the logged-in user
    });
    await transaction.save();
    res.status(201).json(transaction);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
