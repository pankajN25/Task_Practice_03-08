function QuizReview({
  questions,
  answers,
  onRestart,
}) {
  return (
    <div className="t6-review">

      <div className="t6-review-header">
        <h1>Review Answers</h1>

        <button
          className="t6-secondary-button"
          onClick={onRestart}
        >
          Restart Quiz
        </button>
      </div>

      <div className="t6-review-list">

        {questions.map((question, index) => {
          const selectedAnswer =
            answers[question.id] || "Unanswered";

          const isCorrect =
            selectedAnswer ===
            question.correctAnswer;

          return (
            <div
              className={
                isCorrect
                  ? "t6-review-card t6-correct"
                  : "t6-review-card t6-incorrect"
              }
              key={question.id}
            >

              <div className="t6-review-number">
                Question {index + 1}
              </div>

              <h3>{question.question}</h3>

              <p>
                <strong>Your Answer:</strong>{" "}
                {selectedAnswer}
              </p>

              <p>
                <strong>Correct Answer:</strong>{" "}
                {question.correctAnswer}
              </p>

              <div
                className={
                  isCorrect
                    ? "t6-status t6-status-correct"
                    : "t6-status t6-status-incorrect"
                }
              >
                {isCorrect
                  ? "✓ Correct"
                  : "✗ Incorrect"}
              </div>

            </div>
          );
        })}

      </div>

    </div>
  );
}

export default QuizReview;