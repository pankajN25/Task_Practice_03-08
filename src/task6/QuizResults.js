function QuizResults({
  score,
  total,
  percentage,
  onReview,
  onRestart,
}) {
  const passed = percentage >= 70;

  return (
    <div className="t6-card t6-results">

      <div className="t6-result-icon">
        {passed ? "🎉" : "📚"}
      </div>

      <h1>Quiz Completed!</h1>

      <div className="t6-score">
        Score: {score} / {total}
      </div>

      <div className="t6-percentage">
        Percentage: {percentage}%
      </div>

      <div
        className={
          passed
            ? "t6-result-pass"
            : "t6-result-fail"
        }
      >
        Result: {passed ? "Pass" : "Fail"}
      </div>

      <div className="t6-result-actions">
        <button
          className="t6-primary-button"
          onClick={onReview}
        >
          Review Answers
        </button>

        <button
          className="t6-secondary-button"
          onClick={onRestart}
        >
          Restart Quiz
        </button>
      </div>

    </div>
  );
}

export default QuizResults;