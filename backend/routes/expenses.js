const express = require("express");
const Expense = require("../models/Expense");
const auth = require("../middleware/auth");

const router = express.Router();
router.use(auth); // every route below requires a valid token

// GET /api/expenses - list all expenses for the logged-in user
router.get("/", async (req, res) => {
  const expenses = await Expense.find({ user: req.userId }).sort({ date: -1 });
  res.json(expenses);
});

// POST /api/expenses - add a new expense
router.post("/", async (req, res) => {
  try {
    const { title, amount, category, date } = req.body;
    if (!title || amount === undefined) {
      return res.status(400).json({ message: "Title and amount are required" });
    }

    const expense = await Expense.create({
      user: req.userId,
      title,
      amount,
      category,
      date
    });
    res.status(201).json(expense);
  } catch (err) {
    res.status(500).json({ message: "Failed to add expense", error: err.message });
  }
});

// DELETE /api/expenses/:id - remove an expense
router.delete("/:id", async (req, res) => {
  const expense = await Expense.findOneAndDelete({
    _id: req.params.id,
    user: req.userId
  });
  if (!expense) return res.status(404).json({ message: "Expense not found" });
  res.json({ message: "Expense deleted" });
});

// GET /api/expenses/summary - total and per-category breakdown
router.get("/meta/summary", async (req, res) => {
  const expenses = await Expense.find({ user: req.userId });
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  const byCategory = {};
  expenses.forEach((e) => {
    byCategory[e.category] = (byCategory[e.category] || 0) + e.amount;
  });

  res.json({ total, byCategory, count: expenses.length });
});

module.exports = router;
