import './task6.css';

// =============================================================================
// TASK 6 - QUIZ APP WITH TIMER AND REVIEW
// =============================================================================
//
// WHAT YOU ARE BUILDING
// A quiz experience with multiple-choice questions, a countdown timer, scoring,
// answer review, restart, and category/difficulty selection.
//
// The lesson in this task is controlling a multi-step user flow with state:
// setup screen -> active quiz -> result screen -> review screen.
//
// -----------------------------------------------------------------------------
// DATA RULE
// -----------------------------------------------------------------------------
// Keep the question data in this folder in a plain JS file named questions.js.
// Do not fetch from an API for this task. The goal is React state, not network
// requests.
//
// -----------------------------------------------------------------------------
// THE 13 RULES THAT MUST WORK
// -----------------------------------------------------------------------------
//   SETUP
//   1. Show a setup screen with category and difficulty dropdowns.
//   2. Start Quiz filters the question list using those dropdowns.
//   3. If no questions match, show a clear empty state.
//
//   QUIZ
//   4. Show one question at a time.
//   5. Show progress like "Question 2 of 8".
//   6. Show a 30 second timer for each question.
//   7. Selecting an option records the answer.
//   8. Next moves forward. On the final question, the button says Finish.
//   9. If time reaches 0, mark that question unanswered and move forward.
//
//   RESULTS
//   10. Show score, percentage, and pass/fail. Passing is 70% or higher.
//   11. Review screen shows every question, selected answer, correct answer,
//       and whether it was correct.
//   12. Restart returns to setup and clears all answers/timers.
//   13. Do not allow the same question to be answered twice.
//
// -----------------------------------------------------------------------------
// HOW TO SPLIT YOUR CODE (create these files in this folder)
// -----------------------------------------------------------------------------
//   Task6App.js       <- flow state, answers, timer, selected quiz
//     |
//     |-- questions.js      <- local question data array
//     |-- QuizSetup.js      <- category/difficulty/start
//     |-- QuizQuestion.js   <- one question + answer options
//     |-- QuizProgress.js   <- progress + timer
//     |-- QuizResults.js    <- score + action buttons
//     |-- QuizReview.js     <- answer review list
//
// -----------------------------------------------------------------------------
// RULES
// -----------------------------------------------------------------------------
//   - No new npm packages.
//   - Only edit files inside src/task6/
//   - Do NOT edit src/App.js, src/App.css, or anyone else's folder.
//   - Function components with hooks only.
//   - Prefix all CSS class names with t6-
//   - Full details and your PR checklist are in README.md in this folder.
//
// =============================================================================
//
// START HERE: delete the placeholder below and build the real thing.

function Task6App() {
  return (
    <div className="task-placeholder">
      <h2>Task 6 - Quiz App</h2>
      <p>
        Start building in <code>src/task6/Task6App.js</code>
      </p>
      <p>Read README.md in this folder for the full requirements.</p>
    </div>
  );
}

export default Task6App;
