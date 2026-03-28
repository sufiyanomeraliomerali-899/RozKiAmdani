const express = require("express");
const router = express.Router();
// import the Expense model (one directory up)
const Expense = require("../expense.js");

router.get("/", async (req, res) => {
  const expenses = await Expense.find();
  res.json(expenses);
});

router.post("/", async (req, res) => {
  const { title, amount } = req.body;

  const newExpenses = new Expense({ title, amount });
  await newExpenses.save();

  res.json(newExpenses);
});

router.delete("/:id", async (req, res) => {
  await Expense.findByIdAndDelete(req.params.id);
  res.json({ massage: "Deleted Scucessfully" });
});

module.exports = router;
