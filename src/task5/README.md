# Task 5 - Kanban Task Board

**This folder is yours.** Everything you need is in this file.

---

## What you are building

A Kanban board for tracking work. A user can add a task, move it from **Todo**
to **In Progress** to **Done**, edit it, delete it, search the board, and filter
by priority.

The real lesson in this task is updating an array of objects correctly without
mutating state.

## What it should look like when finished

```text
Task title       [ Build login form          ]
Description      [ Validate email/password   ]
Priority         [ High                  v   ]
Due date         [ 2026-08-20                ]
                 [ Add Task ]

Search           [ login                     ]
Priority filter  [ All                   v   ]

Todo (1)              In Progress (1)          Done (1)
+----------------+    +----------------+       +----------------+
| Build login    |    | API loading     |       | Setup CSS      |
| High           |    | Medium          |       | Low            |
| Due: 20 Aug    |    | Due: 18 Aug     |       | Due: 15 Aug    |
| [Edit] [Del]   |    | [<] [>]         |       | [<]            |
+----------------+    +----------------+       +----------------+
```

---

## The 4 form fields

| Field | Input type | Validation rule |
|---|---|---|
| Title | text | Required, at least 3 characters |
| Description | textarea | Optional, max 150 characters, show a live counter |
| Priority | dropdown | Required - Low, Medium, or High |
| Due Date | date | Required, cannot be before today |

## The 12 things that must work

1. **Every input is controlled** - each one needs both `value={...}` and
   `onChange={...}`. Keep all form values in ONE `useState` object.
2. **Manual validation** - write a `validate()` function. Do not use the
   browser's `required` attribute.
3. Invalid submit shows red error text under each failing field and adds
   nothing to the board.
4. Valid submit adds a new task to the **Todo** column and clears the form.
5. The board has exactly three statuses: `todo`, `in-progress`, and `done`.
6. Each task card shows title, description, priority, due date, and status.
7. **Move Right** moves Todo -> In Progress -> Done.
8. **Move Left** moves Done -> In Progress -> Todo.
9. Move buttons are disabled when a task cannot move further.
10. **Delete** removes only that one task.
11. **Edit** loads the task into the form. Saving updates the existing task and
    does not create a duplicate.
12. Search and priority filter work together, and column counts match the
    visible filtered tasks.

---

## How to split your code

Create these files in this folder. Minimum 5 components.

```text
Task5App.js       <- ALL task state lives here
  |
  |-- TaskForm.js       <- add/edit form + validation
  |-- BoardFilters.js   <- search input + priority dropdown
  |-- KanbanBoard.js    <- renders the three columns
        |
        |-- KanbanColumn.js  <- one column + visible count
              |
              |-- TaskCard.js     <- one task card + buttons
```

Data flows down through props. Buttons send actions back up by calling
functions from `Task5App.js`.

---

## The most important rule

Store tasks as **one array**:

```js
const [tasks, setTasks] = useState([]);
```

Do not store this:

```js
const [todoTasks, setTodoTasks] = useState([]);
const [progressTasks, setProgressTasks] = useState([]);
const [doneTasks, setDoneTasks] = useState([]);
```

Separate arrays fall out of sync. Keep one source of truth and calculate each
column from it during render.

---

## Rules

- Only edit files inside `src/task5/`.
- Do **not** edit `src/App.js`, `src/App.css`, or anyone else's folder.
- Do **not** install any new npm packages.
- Function components with hooks only - no class components.
- Prefix all CSS class names with `t5-`.
- Do not mutate state directly.
- Do not use array index as a `key` in lists.

### Common mistakes that will fail review

```js
// WRONG - mutates the existing object
task.status = 'done';

// RIGHT - create a new object inside a new array
setTasks(tasks.map((t) => (
  t.id === task.id ? { ...t, status: 'done' } : t
)));
```

```js
// WRONG - edit creates a duplicate
setTasks([editedTask, ...tasks]);

// RIGHT - edit replaces the matching task
setTasks(tasks.map((t) => (t.id === editedTask.id ? editedTask : t)));
```

---

## Bonus (only if you finish early)

- Save tasks to `localStorage`.
- Add an overdue visual style for tasks whose due date is before today.
- Add a Clear Completed button that removes only Done tasks.

---

## Your branch

```bash
git checkout -b task-5-kanban-board
```

Commit in small steps with clear messages. Push, then open a Pull Request into
`master` - do not merge it yourself.

## Checklist before you open your PR

- [ ] `package.json` is unchanged - I installed nothing
- [ ] All form fields are controlled inputs
- [ ] I wrote my own `validate()` function
- [ ] Red error text appears under each failing field
- [ ] New tasks start in Todo
- [ ] Move Left / Move Right work and are disabled at the ends
- [ ] Edit updates an existing task without duplicating it
- [ ] Delete removes only that one task
- [ ] Search checks title and description
- [ ] Priority filter works with search
- [ ] Column counts match the visible filtered tasks
- [ ] Tasks are stored in one array, not three arrays
- [ ] Keys in lists are NOT the array index
- [ ] State is never mutated directly
- [ ] `npm start` runs with no console errors or warnings
