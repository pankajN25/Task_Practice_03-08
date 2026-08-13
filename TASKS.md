# React Practice Tasks - Intern Onboarding

Welcome! Read this file fully before writing any code.

## Setup

```bash
git clone <REPO_URL>
cd my-app
npm install
npm start
```

The app runs at http://localhost:3000.

You will see a **task switcher** at the top of the page. Click your task's tab
to see your work. Ignore the other tasks; each intern must work only inside
their assigned folder.

## Which task is mine?

| Intern | Task | Branch | Your folder |
|---|---|---|---|
| Intern A | Task 1 - Student Feedback Form | `task-1-feedback-form` | `src/task1/` |
| Intern B | Task 2 - GitHub User Search | `task-2-user-search` | `src/task2/` |
| Intern C | Task 3 - Expense Tracker | `task-3-expense-tracker` | `src/task3/` |
| Intern D | Task 4 - Product Catalog | `task-4-product-catalog` | `src/task4/` |
| Intern E | Task 5 - Kanban Task Board | `task-5-kanban-board` | `src/task5/` |
| Intern F | Task 6 - Quiz App with Timer and Review | `task-6-quiz-app` | `src/task6/` |

## Ground Rules

1. Create your own branch before coding:

   ```bash
   git checkout -b task-1-feedback-form     # Intern A
   git checkout -b task-2-user-search       # Intern B
   git checkout -b task-3-expense-tracker   # Intern C
   git checkout -b task-4-product-catalog   # Intern D
   git checkout -b task-5-kanban-board      # Intern E
   git checkout -b task-6-quiz-app          # Intern F
   ```

2. Only edit files inside your own task folder.
3. Do not edit `src/App.js`, `src/App.css`, `package.json`, or another intern's folder.
4. Do not install any new npm packages.
5. Use function components and hooks only. No class components.
6. Keep inputs controlled with `value` and `onChange`.
7. Do not mutate state directly.
8. Do not use array index as a `key` in lists.
9. Commit in small steps with clear messages.
10. Push your branch and open a Pull Request into `master`. Do not merge it yourself.
11. In the PR description write what you built, anything incomplete, and how long it took.
12. `npm start` must run with no console errors and no warnings.

## Task Summary

Each folder has its own `README.md` with full requirements, structure, hints,
bonus work, and checklist. Read the folder README before coding.

### Task 1 - Student Feedback Form

**Folder:** `src/task1/`

Build a controlled feedback form with validation, submitted feedback cards,
delete support, an empty state, and a live total count.

Required components:

- `FeedbackForm.js`
- `FeedbackList.js`
- `FeedbackCard.js`

### Task 2 - GitHub User Search

**Folder:** `src/task2/`

Build a GitHub profile search dashboard using `fetch`, with loading, error,
success, profile card, top repositories, and sorting.

Required components:

- `SearchBar.js`
- `UserCard.js`
- `RepoList.js`

### Task 3 - Expense Tracker

**Folder:** `src/task3/`

Build an expense tracker with validation, totals, category breakdown, filters,
delete support, empty states, and highest-expense highlighting.

Required components:

- `ExpenseForm.js`
- `ExpenseSummary.js`
- `ExpenseFilter.js`
- `ExpenseList.js`
- `ExpenseItem.js`

### Task 4 - Product Catalog

**Folder:** `src/task4/`

Build a product catalog from an API with loading/error/success states, debounced
search, API-driven category filter, sorting, pagination, and clear filters.

Required components:

- `FilterBar.js`
- `ProductGrid.js`
- `ProductCard.js`
- `Pagination.js`

### Task 5 - Kanban Task Board

**Folder:** `src/task5/`

Build a Kanban board with add/edit/delete, three columns, move left/right,
search, priority filter, visible column counts, and one source-of-truth task
array.

Required components:

- `TaskForm.js`
- `BoardFilters.js`
- `KanbanBoard.js`
- `KanbanColumn.js`
- `TaskCard.js`

### Task 6 - Quiz App with Timer and Review

**Folder:** `src/task6/`

Build a local-data quiz app with setup filters, one-question-at-a-time flow,
30 second timer, scoring, pass/fail result, review answers, and restart.

Required files/components:

- `questions.js`
- `QuizSetup.js`
- `QuizQuestion.js`
- `QuizProgress.js`
- `QuizResults.js`
- `QuizReview.js`

## Review Checklist

- [ ] Work is inside the correct task folder
- [ ] `package.json` is unchanged
- [ ] Components are split as requested in the folder README
- [ ] Props flow is clear
- [ ] State is not mutated directly
- [ ] Lists use stable IDs as keys
- [ ] Loading/error/empty states are handled where required
- [ ] Form validation is manual where required
- [ ] CSS class names use the task prefix, for example `t5-` or `t6-`
- [ ] `npm start` runs with no console errors or warnings
