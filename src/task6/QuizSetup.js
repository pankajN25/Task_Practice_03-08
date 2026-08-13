import { useState } from "react";

function QuizSetup({
  category,
  difficulty,
  setCategory,
  setDifficulty,
  onStartQuiz,
}) {
  const [error, setError] = useState("");

  const handleStart = () => {
    const started = onStartQuiz();

    if (!started) {
      setError("No questions match this setup.");
    } else {
      setError("");
    }
  };

  return (
    <div className="t6-card t6-setup">
      <h1>Quiz App</h1>

      <p className="t6-subtitle">
        Test your knowledge of React, JavaScript and CSS.
      </p>

      {/* Category */}
      <div className="t6-form-group">
        <label htmlFor="category">
          Category
        </label>

        <select
          id="category"
          value={category}
          onChange={(event) =>
            setCategory(event.target.value)
          }
        >
          <option value="All">All</option>
          <option value="React">React</option>
          <option value="JavaScript">
            JavaScript
          </option>
          <option value="CSS">CSS</option>
        </select>
      </div>

      {/* Difficulty */}
      <div className="t6-form-group">
        <label htmlFor="difficulty">
          Difficulty
        </label>

        <select
          id="difficulty"
          value={difficulty}
          onChange={(event) =>
            setDifficulty(event.target.value)
          }
        >
          <option value="All">All</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </div>

      {/* Start Quiz */}
      <button
        type="button"
        className="t6-primary-button"
        onClick={handleStart}
      >
        Start Quiz
      </button>

      {/* Error */}
      {error && (
        <p className="t6-error">
          {error}
        </p>
      )}
    </div>
  );
}

export default QuizSetup;