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

## Ground Rules

1. Create your branch before coding:

   ```bash
   git checkout -b python-task-1-student-grades   # Intern A
   git checkout -b python-task-2-guessing-game    # Intern B
   git checkout -b python-task-3-bank-manager     # Intern C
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
