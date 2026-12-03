function ExpenseItem({
  expense,
  highestExpense,
  onDelete,
}) {
  const isHighest =
    expense.amount === highestExpense;

  const formattedDate = new Date(
    `${expense.date}T00:00:00`
  ).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <div
      className={
        isHighest
          ? "t3-expense-item t3-highest"
          : "t3-expense-item"
      }
    >
      <div className="t3-expense-info">
        <h3>{expense.title}</h3>

        <span className="t3-category">
          {expense.category}
        </span>

        <p>{formattedDate}</p>
      </div>

      <div className="t3-expense-right">
        <strong>
          ₹{expense.amount.toLocaleString("en-IN")}
        </strong>

        <button
          className="t3-delete-button"
          onClick={() => onDelete(expense.id)}
          type="button"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default ExpenseItem;