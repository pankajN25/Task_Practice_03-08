# Python Practice Tasks - Intern Assignments

These tasks are for interns who know basic Python and need practice with:

- condition statements
- loops
- functions
- exception handling
- lists and dictionaries
- simple file handling
- clean menu-based programs

Each intern should work only inside their own task folder.

## Setup

Python 3.10 or higher is recommended.

```bash
cd python-practice-tasks
python --version
```

Run a task like this:

```bash
cd task1-student-grade-system
python main.py
```

On some systems, use `python3 main.py` instead.

## Assignment Table

| Intern | Task | Branch | Folder |
|---|---|---|---|
| Intern A | Task 1 - Student Grade Management System | `python-task-1-student-grades` | `task1-student-grade-system/` |
| Intern B | Task 2 - Number Guessing Game with Scoreboard | `python-task-2-guessing-game` | `task2-number-guessing-game/` |
| Intern C | Task 3 - Mini Bank Account Manager | `python-task-3-bank-manager` | `task3-mini-bank-account/` |
| Intern D | Task 4 - Inventory Stock Manager | `python-task-4-inventory-stock` | `task4-inventory-stock-manager/` |
| Intern E | Task 5 - Library Book Tracker | `python-task-5-library-tracker` | `task5-library-book-tracker/` |
| Intern F | Task 6 - Movie Ticket Booking | `python-task-6-ticket-booking` | `task6-movie-ticket-booking/` |

## Ground Rules

1. Create your branch before coding:

   ```bash
   git checkout -b python-task-1-student-grades   # Intern A
   git checkout -b python-task-2-guessing-game    # Intern B
   git checkout -b python-task-3-bank-manager     # Intern C
   git checkout -b python-task-4-inventory-stock  # Intern D
   git checkout -b python-task-5-library-tracker  # Intern E
   git checkout -b python-task-6-ticket-booking   # Intern F
   ```

2. Only edit files inside your assigned task folder.
3. Do not install any external packages.
4. Use plain Python only.
5. Write functions. Do not put the whole program in one giant block.
6. Use `try` / `except` for number inputs.
7. Use loops for menus and repeated input.
8. Validate user input and show friendly error messages.
9. Program should not crash for normal wrong input.
10. Commit in small steps with clear messages.

## Study Plan

These tasks are ordered from basic practice to slightly more logic-heavy
practice:

1. **Task 1 - Student Grade Management System**
   Practice marks validation, grade conditions, reports, and searching.
2. **Task 2 - Number Guessing Game**
   Practice `while` loops, random numbers, hints, attempts, and score logic.
3. **Task 3 - Mini Bank Account Manager**
   Practice updating balances, transaction history, and validation.
4. **Task 4 - Inventory Stock Manager**
   Practice product CRUD, stock updates, selling rules, and inventory reports.
5. **Task 5 - Library Book Tracker**
   Practice issue/return status changes, availability checks, and summaries.
6. **Task 6 - Movie Ticket Booking**
   Practice booking IDs, seat availability, cancellation, and revenue summary.

## Review Checklist

- [ ] Program runs using `python main.py`
- [ ] No external packages are used
- [ ] Code is split into useful functions
- [ ] Conditions are used clearly
- [ ] Loops are used correctly
- [ ] Invalid input is handled with `try` / `except`
- [ ] Empty data cases are handled
- [ ] Menu repeats until user chooses Exit
- [ ] Output is readable
- [ ] Code names are clear
