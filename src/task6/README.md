# Task 6 - Quiz App with Timer and Review

**This folder is yours.** Everything you need is in this file.

---

## What you are building

A quiz app where a user chooses a category and difficulty, answers one question
at a time, races a 30 second timer, sees a final score, and reviews every answer.

The real lesson in this task is controlling a multi-step flow:

```text
Setup -> Active Quiz -> Results -> Review
```

Do not use an API for this task. Keep the questions in a local `questions.js`
file inside this folder.

## What it should look like when finished

```text
Category       [ React        v ]
Difficulty     [ Easy         v ]
               [ Start Quiz ]

Question 2 of 8                         00:24
What hook is used to store component state?

( ) useEffect
(*) useState
( ) useMemo
( ) useRef

[ Next ]

Score: 6 / 8
Percentage: 75%
Result: Pass

[ Review Answers ] [ Restart Quiz ]
```

---

## Local question data

Create `questions.js` in this folder and export an array like this:

```js
export const questions = [
  {
    id: 'react-1',
    category: 'React',
    difficulty: 'Easy',
    question: 'What hook is used to store component state?',
    options: ['useEffect', 'useState', 'useMemo', 'useRef'],
    correctAnswer: 'useState',
  },
];
```

Add at least **12 questions total**:

- At least 4 React questions
- At least 4 JavaScript questions
- At least 4 CSS questions
- At least 2 Easy, 2 Medium, and 2 Hard questions overall

---

## The 13 things that must work

### Setup screen

1. Show a category dropdown: All / React / JavaScript / CSS.
2. Show a difficulty dropdown: All / Easy / Medium / Hard.
3. Clicking **Start Quiz** filters the local question list by those choices.
4. If no questions match, show `No questions match this setup.`

### Quiz screen

5. Show one question at a time.
6. Show progress: `Question 2 of 8`.
7. Show a 30 second timer for the current question.
8. Selecting an option records the answer for that question.
9. The selected option should be visibly marked.
10. The **Next** button is disabled until an answer is selected or time is up.
11. On the final question, the button text changes to **Finish**.
12. If time reaches 0, save that question as unanswered and automatically move
    to the next question.
13. Do not allow the same question to be answered twice.

### Results and review

1. Show score like `Score: 6 / 8`.
2. Show percentage.
3. Show Pass/Fail. Passing is 70% or higher.
4. **Review Answers** shows every question with:
   - selected answer, or `Unanswered`
   - correct answer
   - Correct / Incorrect status
5. **Restart Quiz** returns to setup and clears all answers and timers.

---

## How to split your code

Create these files in this folder. Minimum 6 components/files.

```text
Task6App.js       <- flow state, answers, timer, selected quiz
  |
  |-- questions.js      <- local question data
  |-- QuizSetup.js      <- category/difficulty dropdowns + start button
  |-- QuizQuestion.js   <- one question + answer options
  |-- QuizProgress.js   <- progress text + timer
  |-- QuizResults.js    <- score, percentage, pass/fail, buttons
  |-- QuizReview.js     <- review list
```

All quiz flow state lives in `Task6App.js`. Child components receive data and
callbacks through props.

---

## Timer hints

Use one `useEffect` for the countdown.

```js
useEffect(() => {
  if (screen !== 'quiz') return;
  if (timeLeft === 0) {
    handleTimeUp();
    return;
  }

  const timer = setTimeout(() => {
    setTimeLeft((current) => current - 1);
  }, 1000);

  return () => clearTimeout(timer);
}, [screen, timeLeft]);
```

When the user moves to the next question, reset `timeLeft` back to `30`.

---

## Rules

- Only edit files inside `src/task6/`.
- Do **not** edit `src/App.js`, `src/App.css`, or anyone else's folder.
- Do **not** install any new npm packages.
- Function components with hooks only - no class components.
- Prefix all CSS class names with `t6-`.
- Do not mutate state directly.
- Do not use array index as a `key` in lists.

### Common mistakes that will fail review

```js
// WRONG - mutates the answers object
answers[currentQuestion.id] = selectedOption;

// RIGHT - create a new object
setAnswers({
  ...answers,
  [currentQuestion.id]: selectedOption,
});
```

```js
// WRONG - timer keeps running after leaving the quiz screen
setTimeout(() => setTimeLeft(timeLeft - 1), 1000);

// RIGHT - return cleanup from useEffect
return () => clearTimeout(timer);
```

---

## Bonus (only if you finish early)

- Add a Skip button that marks the question as unanswered.
- Randomize question order when the quiz starts.
- Save the best score to `localStorage`.

---

## Your branch

```bash
git checkout -b task-6-quiz-app
```

Commit in small steps with clear messages. Push, then open a Pull Request into
`master` - do not merge it yourself.

## Checklist before you open your PR

- [ ] `package.json` is unchanged - I installed nothing
- [ ] `questions.js` has at least 12 questions
- [ ] Setup filters by category and difficulty
- [ ] Empty setup state works
- [ ] One question appears at a time
- [ ] Progress text is correct
- [ ] Timer counts down from 30 for each question
- [ ] Timer is cleaned up correctly
- [ ] Selected option is visibly marked
- [ ] Next is disabled until an answer is selected or time is up
- [ ] Final button says Finish
- [ ] Time-up saves the question as unanswered
- [ ] Score and percentage are correct
- [ ] Pass/Fail uses 70% as the cutoff
- [ ] Review shows selected answer, correct answer, and status
- [ ] Restart clears answers and returns to setup
- [ ] State is never mutated directly
- [ ] Keys in lists are NOT the array index
- [ ] `npm start` runs with no console errors or warnings
