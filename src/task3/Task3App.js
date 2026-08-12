import { useState } from "react";
import ExpenseForm from "./ExpenseForm";
import ExpenseSummary from "./ExpenseSummary";
import ExpenseFilter from "./ExpenseFilter";
import ExpenseList from "./ExpenseList";
import "./task3.css";

function Task3App() {
  const [expenses, setExpenses] = useState([]);
  const [filter, setFilter] = useState("All");

  // Add new expense
  const addExpense = (newExpense) => {
    setExpenses((prevExpenses) => [newExpense, ...prevExpenses]);
  };

  // Delete expense
  const deleteExpense = (id) => {
    setExpenses((prevExpenses) =>
      prevExpenses.filter((expense) => expense.id !== id)
    );
  };

  // Filter expenses
  const filteredExpenses =
    filter === "All"
      ? expenses
      : expenses.filter((expense) => expense.category === filter);

  return (
    <div className="t3-app">
      <div className="t3-container">
        <h1 className="t3-title">Expense Tracker</h1>

        <ExpenseForm onAddExpense={addExpense} />

        <ExpenseSummary
          expenses={filteredExpenses}
          allExpenses={expenses}
        />

        <ExpenseFilter
          currentFilter={filter}
          onFilterChange={setFilter}
        />

        <ExpenseList
          expenses={filteredExpenses}
          allExpenses={expenses}
          onDelete={deleteExpense}
        />
      </div>
    </div>
  );
}

export default Task3App;