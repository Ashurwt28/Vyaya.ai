import { useState } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import AIInsights from "./components/AIInsights";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [refreshAI, setRefreshAI] = useState(0);

  const addExpense = (expense) => {
    setExpenses(prev => [...prev, expense]);
    setRefreshAI(prev => prev + 1); // 🔥 FORCE AI RELOAD
  };

  return (
    <div className="app">
      <h1>Vyaya.ai</h1>
      <ExpenseForm onAdd={addExpense} />
      <ExpenseList expenses={expenses} />
      <AIInsights refresh={refreshAI} />
    </div>
  );
}

export default App;
