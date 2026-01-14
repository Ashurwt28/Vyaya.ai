const express = require("express");
const router = express.Router();
const { expenses } = require("../memoryStore");

router.get("/", (req, res) => {
  res.json(expenses);
});

router.post("/", (req, res) => {
  expenses.push(req.body);
  res.json({ success: true });
});

module.exports = router;
