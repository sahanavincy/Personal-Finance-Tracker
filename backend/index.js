// Import dependencies
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

// Initialize app
const app = express();
app.use(cors());
app.use(bodyParser.json());

// Routes
app.get("/", (req, res) => {
  res.send("Backend is running successfully 🚀");
});

// Sample API for adding expense (dummy)
app.post("/add-expense", (req, res) => {
  const { title, amount } = req.body;
  console.log("Expense received:", title, amount);
  res.json({ message: "Expense added successfully!" });
});

// Start server
const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Server is running on port ${PORT}`));
