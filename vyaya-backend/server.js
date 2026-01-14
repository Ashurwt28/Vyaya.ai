const express = require("express");
const cors = require("cors");

const expensesRoute = require("./routes/expenses");
const insightsRoute = require("./routes/insights");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/expenses", expensesRoute);
app.use("/api/insights", insightsRoute);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
