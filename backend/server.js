const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// In-memory expense storage
let expenses = [];

// Get all expenses
app.get("/expenses", (req, res) => {
  res.json(expenses);
});

// Add a new expense
app.post("/add-expense", (req, res) => {
  const { title, amount } = req.body;
  if (!title || !amount) return res.status(400).json({ message: "Missing fields" });

  expenses.push({ title, amount });
  res.json({ message: "Expense added", expenses });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
