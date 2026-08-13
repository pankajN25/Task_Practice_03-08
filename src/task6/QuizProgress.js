function QuizProgress({
  currentIndex,
  totalQuestions,
  timeLeft,
}) {
  return (
    <div className="t6-progress">
      <span>
        Question {currentIndex + 1} of{" "}
        {totalQuestions}
      </span>

      <span
        className={
          timeLeft <= 10
            ? "t6-timer t6-timer-warning"
            : "t6-timer"
        }
      >
        00:{String(timeLeft).padStart(2, "0")}
      </span>
    </div>
  );
}

export default QuizProgress;