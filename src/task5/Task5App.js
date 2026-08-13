import './task5.css';

// =============================================================================
// TASK 5 - KANBAN TASK BOARD
// =============================================================================
//
// WHAT YOU ARE BUILDING
// A small Kanban board where interns can add tasks, move them through columns,
// edit/delete them, search, filter by priority, and see accurate counts.
//
// The lesson in this task is updating nested state without mutation. One task
// moves between Todo, In Progress, and Done, while the same single source of
// truth stays correct.
//
// -----------------------------------------------------------------------------
// THE 12 RULES THAT MUST WORK
// -----------------------------------------------------------------------------
//   FORM
//   1. Add a new task with title, description, priority, and due date.
//   2. All inputs are controlled and kept in one useState object.
//   3. Validate manually: title min 3 chars, priority required, due date
//      required and cannot be before today.
//
//   BOARD
//   4. Show three columns: Todo, In Progress, Done.
//   5. New tasks always start in Todo.
//   6. Each task card shows title, description, priority, due date, and status.
//   7. Each card has Move Left / Move Right buttons. Disable buttons at the ends.
//   8. Each card has Delete and Edit buttons.
//
//   EDITING
//   9. Edit loads the task back into the form, updates that task, and does not
//      create a duplicate.
//
//   SEARCH AND FILTERS
//   10. Search by title or description, case-insensitive.
//   11. Filter by priority: All / Low / Medium / High.
//   12. Column counts must match the visible filtered tasks, not the raw total.
//
// -----------------------------------------------------------------------------
// STATE RULE
// -----------------------------------------------------------------------------
// Store tasks as one array in Task5App.js. Do not store separate todoTasks,
// progressTasks, and doneTasks arrays. Columns are calculated from the one array.
//
// -----------------------------------------------------------------------------
// HOW TO SPLIT YOUR CODE (create these files in this folder)
// -----------------------------------------------------------------------------
//   Task5App.js       <- THIS FILE. tasks, filters, edit state live here
//     |
//     |-- TaskForm.js       <- add/edit form + validation
//     |-- BoardFilters.js   <- search box + priority filter
//     |-- KanbanBoard.js    <- renders the three columns
//           |
//           |-- KanbanColumn.js  <- one column
//                 |
//                 |-- TaskCard.js     <- one task card + buttons
//
// -----------------------------------------------------------------------------
// RULES
// -----------------------------------------------------------------------------
//   - No new npm packages.
//   - Only edit files inside src/task5/
//   - Do NOT edit src/App.js, src/App.css, or anyone else's folder.
//   - Function components with hooks only.
//   - Prefix all CSS class names with t5-
//   - Full details and your PR checklist are in README.md in this folder.
//
// =============================================================================
//
// START HERE: delete the placeholder below and build the real thing.

function Task5App() {
  return (
    <div className="task-placeholder">
      <h2>Task 5 - Kanban Task Board</h2>
      <p>
        Start building in <code>src/task5/Task5App.js</code>
      </p>
      <p>Read README.md in this folder for the full requirements.</p>
    </div>
  );
}

export default Task5App;
