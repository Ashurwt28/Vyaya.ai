const express = require("express");
const router = express.Router();
const { expenses } = require("../memoryStore");

router.get("/", (req, res) => {
  if (expenses.length === 0) {
    return res.json({
      insights: ["No spending data yet. Start tracking your expenses."]
    });
  }

  let total = 0;
  const categoryMap = {};

  expenses.forEach(e => {
    total += Number(e.amount);
    categoryMap[e.category] =
      (categoryMap[e.category] || 0) + Number(e.amount);
  });

  const topCategory = Object.keys(categoryMap)
    .reduce((a, b) => categoryMap[a] > categoryMap[b] ? a : b);

  res.json({
    insights: [
      `You have spent ₹${total} in total.`,
      `Top spending category is ${topCategory}.`
    ]
  });
});

module.exports = router;
