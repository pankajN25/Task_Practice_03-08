import ExpenseItem from "./ExpenseItem";

function ExpenseList({
  expenses,
  allExpenses,
  onDelete,
}) {
  if (allExpenses.length === 0) {
    return (
      <div className="t3-empty">
        No expenses added yet.
      </div>
    );
  }

  if (expenses.length === 0) {
    return (
      <div className="t3-empty">
        No expenses in this category.
      </div>
    );
  }

  const highestExpense = Math.max(
    ...expenses.map((expense) => expense.amount)
  );

  return (
    <div className="t3-list">
      {expenses.map((expense) => (
        <ExpenseItem
          key={expense.id}
          expense={expense}
          highestExpense={highestExpense}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default ExpenseList;