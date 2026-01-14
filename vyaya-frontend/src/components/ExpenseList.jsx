function ExpenseList({ expenses }) {
  return (
    <div>
      {expenses.map(e => (
        <div key={e.id}>
          <strong>{e.category}</strong> — ₹{e.amount}
          <div>{e.date}</div>
        </div>
      ))}
    </div>
  );
}

export default ExpenseList;
