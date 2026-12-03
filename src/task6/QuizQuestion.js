function QuizQuestion({
  question,
  selectedAnswer,
  onAnswer,
  onNext,
  isLastQuestion,
  timeLeft,
}) {
  const hasAnswered = Boolean(selectedAnswer);

  return (
    <div className="t6-card t6-question-card">

      <h2 className="t6-question">
        {question.question}
      </h2>

      <div className="t6-options">
        {question.options.map((option) => {
          const isSelected =
            selectedAnswer === option;

          return (
            <button
              key={option}
              type="button"
              className={
                isSelected
                  ? "t6-option t6-selected"
                  : "t6-option"
              }
              onClick={() => onAnswer(option)}
              disabled={hasAnswered}
            >
              <span className="t6-radio">
                {isSelected ? "●" : "○"}
              </span>

              {option}
            </button>
          );
        })}
      </div>

      <button
        className="t6-primary-button t6-next-button"
        onClick={onNext}
        disabled={!hasAnswered && timeLeft > 0}
      >
        {isLastQuestion ? "Finish" : "Next"}
      </button>

      {timeLeft === 0 && !hasAnswered && (
        <p className="t6-time-message">
          Time's up! Moving to the next question...
        </p>
      )}
    </div>
  );
}

export default QuizQuestion;