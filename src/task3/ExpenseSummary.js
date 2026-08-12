function ExpenseSummary({ expenses, allExpenses }) {
  // Total for currently selected filter
  const filteredTotal = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  // Overall total for category percentages
  const overallTotal = allExpenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  // Category totals
  const categoryTotals = {};

  allExpenses.forEach((expense) => {
    if (!categoryTotals[expense.category]) {
      categoryTotals[expense.category] = 0;
    }

    categoryTotals[expense.category] += expense.amount;
  });

  const formatMoney = (value) => {
    return `₹${value.toLocaleString("en-IN")}`;
  };

  return (
    <section className="t3-summary">
      <div className="t3-total-card">
        <span>Total Spent</span>

        <strong>{formatMoney(filteredTotal)}</strong>
      </div>

      {overallTotal > 0 && (
        <div className="t3-category-summary">
          <h2>Category Breakdown</h2>

          <div className="t3-category-grid">
            {Object.entries(categoryTotals).map(
              ([category, total]) => {
                const percentage =
                  (total / overallTotal) * 100;

                return (
                  <div
                    className="t3-category-card"
                    key={category}
                  >
                    <span>{category}</span>

                    <strong>{formatMoney(total)}</strong>

                    <small>
                      {percentage.toFixed(0)}%
                    </small>
                  </div>
                );
              }
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default ExpenseSummary;