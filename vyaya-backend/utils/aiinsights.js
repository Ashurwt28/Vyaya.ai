import { useEffect, useState } from "react";

function AIInsights({ refresh }) {
  const [insights, setInsights] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/insights")
      .then(res => res.json())
      .then(data => setInsights(data.insights));
  }, [refresh]); // 🔥 VERY IMPORTANT

  return (
    <div className="card">
      <h3>AI Insights</h3>
      <ul>
        {insights.map((i, idx) => (
          <li key={idx}>{i}</li>
        ))}
      </ul>
    </div>
  );
}

export default AIInsights;
