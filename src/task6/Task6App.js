import { useEffect, useState } from "react";
import { questions } from "./questions";

import QuizSetup from "./QuizSetup";
import QuizQuestion from "./QuizQuestion";
import QuizProgress from "./QuizProgress";
import QuizResults from "./QuizResults";
import QuizReview from "./QuizReview";

import "./task6.css";

function Task6App() {
  const [screen, setScreen] = useState("setup");

  const [category, setCategory] = useState("All");
  const [difficulty, setDifficulty] = useState("All");

  const [quizQuestions, setQuizQuestions] = useState([]);

  const [currentIndex, setCurrentIndex] = useState(0);

  const [answers, setAnswers] = useState({});

  const [timeLeft, setTimeLeft] = useState(30);

  // Start quiz
  const startQuiz = () => {
    const filteredQuestions = questions.filter((question) => {
      const categoryMatch =
        category === "All" || question.category === category;

      const difficultyMatch =
        difficulty === "All" ||
        question.difficulty === difficulty;

      return categoryMatch && difficultyMatch;
    });

    if (filteredQuestions.length === 0) {
      return false;
    }

    setQuizQuestions(filteredQuestions);
    setCurrentIndex(0);
    setAnswers({});
    setTimeLeft(30);
    setScreen("quiz");

    return true;
  };

  // Store selected answer
  const handleAnswer = (selectedAnswer) => {
    const currentQuestion = quizQuestions[currentIndex];

    if (!currentQuestion) {
      return;
    }

    // Don't allow the same question to be answered twice
    if (answers[currentQuestion.id]) {
      return;
    }

    setAnswers((previousAnswers) => ({
      ...previousAnswers,
      [currentQuestion.id]: selectedAnswer,
    }));
  };

  // Move to next question
  const moveToNextQuestion = () => {
    const isLastQuestion =
      currentIndex === quizQuestions.length - 1;

    if (isLastQuestion) {
      setScreen("results");
      return;
    }

    setCurrentIndex((current) => current + 1);
    setTimeLeft(30);
  };

  // Timer reaches zero
  const handleTimeUp = () => {
    const currentQuestion = quizQuestions[currentIndex];

    if (!currentQuestion) {
      return;
    }

    // If already answered, don't overwrite the answer
    if (answers[currentQuestion.id]) {
      return;
    }

    const isLastQuestion =
      currentIndex === quizQuestions.length - 1;

    if (isLastQuestion) {
      setScreen("results");
      return;
    }

    setCurrentIndex((current) => current + 1);
    setTimeLeft(30);
  };

  // Timer
  useEffect(() => {
    if (screen !== "quiz") {
      return;
    }

    if (timeLeft === 0) {
      handleTimeUp();
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((current) => current - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [screen, timeLeft]);

  // Calculate score
  const calculateScore = () => {
    return quizQuestions.reduce((score, question) => {
      if (
        answers[question.id] === question.correctAnswer
      ) {
        return score + 1;
      }

      return score;
    }, 0);
  };

  // Restart quiz
  const restartQuiz = () => {
    setScreen("setup");
    setCategory("All");
    setDifficulty("All");
    setQuizQuestions([]);
    setCurrentIndex(0);
    setAnswers({});
    setTimeLeft(30);
  };

  const currentQuestion = quizQuestions[currentIndex];

  const score = calculateScore();

  const percentage =
    quizQuestions.length > 0
      ? Math.round((score / quizQuestions.length) * 100)
      : 0;

  return (
    <div className="t6-app">
      <div className="t6-container">

        {screen === "setup" && (
          <QuizSetup
            category={category}
            difficulty={difficulty}
            setCategory={setCategory}
            setDifficulty={setDifficulty}
            onStartQuiz={startQuiz}
          />
        )}

        {screen === "quiz" && currentQuestion && (
          <>
            <QuizProgress
              currentIndex={currentIndex}
              totalQuestions={quizQuestions.length}
              timeLeft={timeLeft}
            />

            <QuizQuestion
              question={currentQuestion}
              selectedAnswer={
                answers[currentQuestion.id] || ""
              }
              onAnswer={handleAnswer}
              onNext={moveToNextQuestion}
              isLastQuestion={
                currentIndex ===
                quizQuestions.length - 1
              }
              timeLeft={timeLeft}
            />
          </>
        )}

        {screen === "results" && (
          <QuizResults
            score={score}
            total={quizQuestions.length}
            percentage={percentage}
            onReview={() => setScreen("review")}
            onRestart={restartQuiz}
          />
        )}

        {screen === "review" && (
          <QuizReview
            questions={quizQuestions}
            answers={answers}
            onRestart={restartQuiz}
          />
        )}

      </div>
    </div>
  );
}

export default Task6App;