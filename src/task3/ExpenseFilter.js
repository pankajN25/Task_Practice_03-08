const categories = [
  "All",
  "Food",
  "Travel",
  "Shopping",
  "Bills",
  "Other",
];

function ExpenseFilter({
  currentFilter,
  onFilterChange,
}) {
  return (
    <div className="t3-filter">
      {categories.map((category) => (
        <button
          key={category}
          className={
            currentFilter === category
              ? "t3-filter-button t3-active"
              : "t3-filter-button"
          }
          onClick={() => onFilterChange(category)}
          type="button"
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default ExpenseFilter;