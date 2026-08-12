import { useState } from "react";

function ExpenseForm({ onAddExpense }) {
  const getToday = () => {
    return new Date().toISOString().split("T")[0];
  };

  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "",
    date: getToday(),
  });

  const [errors, setErrors] = useState({});

  // Handle all inputs
  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((prevForm) => ({
      ...prevForm,
      [name]: value,
    }));

    // Remove error when user starts correcting field
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: "",
    }));
  };

  // Validation
  const validate = () => {
    const newErrors = {};

    if (!form.title.trim()) {
      newErrors.title = "Title is required.";
    } else if (form.title.trim().length < 3) {
      newErrors.title = "Title must be at least 3 characters.";
    }

    if (!form.amount) {
      newErrors.amount = "Amount is required.";
    } else if (
      isNaN(Number(form.amount)) ||
      Number(form.amount) <= 0
    ) {
      newErrors.amount = "Amount must be greater than 0.";
    }

    if (!form.category) {
      newErrors.category = "Please select a category.";
    }

    const today = new Date().toISOString().split("T")[0];

    if (!form.date) {
      newErrors.date = "Date is required.";
    } else if (form.date > today) {
      newErrors.date = "Date cannot be in the future.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    const newExpense = {
      id: `${Date.now()}-${Math.random()}`,
      title: form.title.trim(),
      amount: Number(form.amount),
      category: form.category,
      date: form.date,
    };

    onAddExpense(newExpense);

    // Clear form
    setForm({
      title: "",
      amount: "",
      category: "",
      date: getToday(),
    });

    setErrors({});
  };

  return (
    <form className="t3-form" onSubmit={handleSubmit}>
      <div className="t3-form-group">
        <label htmlFor="title">Title</label>

        <input
          id="title"
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Lunch at cafe"
        />

        {errors.title && (
          <p className="t3-error">{errors.title}</p>
        )}
      </div>

      <div className="t3-form-group">
        <label htmlFor="amount">Amount</label>

        <input
          id="amount"
          type="number"
          name="amount"
          value={form.amount}
          onChange={handleChange}
          placeholder="450"
          min="0"
          step="0.01"
        />

        {errors.amount && (
          <p className="t3-error">{errors.amount}</p>
        )}
      </div>

      <div className="t3-form-group">
        <label htmlFor="category">Category</label>

        <select
          id="category"
          name="category"
          value={form.category}
          onChange={handleChange}
        >
          <option value="">Select Category</option>
          <option value="Food">Food</option>
          <option value="Travel">Travel</option>
          <option value="Shopping">Shopping</option>
          <option value="Bills">Bills</option>
          <option value="Other">Other</option>
        </select>

        {errors.category && (
          <p className="t3-error">{errors.category}</p>
        )}
      </div>

      <div className="t3-form-group">
        <label htmlFor="date">Date</label>

        <input
          id="date"
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
        />

        {errors.date && (
          <p className="t3-error">{errors.date}</p>
        )}
      </div>

      <button className="t3-add-button" type="submit">
        Add Expense
      </button>
    </form>
  );
}

export default ExpenseForm;