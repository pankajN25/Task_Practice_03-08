# Task 1 - Student Grade Management System

**This folder is yours.** Build the full program in `main.py`.

## Goal

Create a menu-based Python program to manage student marks, calculate grades,
and print useful reports.

This task is simple in concept, but it should be built properly with functions,
loops, conditions, validation, and exception handling.

## What the program should do

```text
Student Grade Management System

1. Add student
2. View all students
3. Search student by name
4. Show class report
5. Delete student
6. Exit

Choose an option:
```

## Student Data

For each student, store:

| Field | Rule |
|---|---|
| Name | Required, at least 3 characters |
| Roll number | Required, must be unique |
| Python marks | 0 to 100 |
| SQL marks | 0 to 100 |
| HTML marks | 0 to 100 |

Store all students in a list of dictionaries.

Example:

```python
students = [
    {
        "name": "Rahul Sharma",
        "roll": "101",
        "python": 85,
        "sql": 78,
        "html": 92,
    }
]
```

## Requirements

1. Show a menu repeatedly until the user chooses Exit.
2. Add student with validation.
3. Use `try` / `except` when reading marks.
4. Marks must be numbers from `0` to `100`.
5. Roll number must be unique.
6. Calculate total marks out of `300`.
7. Calculate average percentage.
8. Assign grade using conditions:

   | Average | Grade |
   |---|---|
   | 90 to 100 | A+ |
   | 80 to 89 | A |
   | 70 to 79 | B |
   | 60 to 69 | C |
   | 40 to 59 | D |
   | Below 40 | Fail |

9. View all students in a readable report.
10. Search student by name, case-insensitive.
11. Delete student by roll number.
12. Show class report:
    - total students
    - class average
    - highest average student
    - lowest average student
    - number of passed students
    - number of failed students

## Function Structure

Create at least these functions:

```python
def show_menu():
    pass

def read_marks(subject_name):
    pass

def calculate_total(student):
    pass

def calculate_average(student):
    pass

def calculate_grade(average):
    pass

def add_student(students):
    pass

def view_students(students):
    pass

def search_student(students):
    pass

def delete_student(students):
    pass

def show_class_report(students):
    pass
```

You may add more functions if needed.

## Important Cases to Handle

- User enters text instead of marks.
- User enters marks below `0` or above `100`.
- User tries to add duplicate roll number.
- User searches when no students exist.
- User deletes a roll number that does not exist.
- User selects an invalid menu option.

## Bonus

- Save the final report to `reports/student_report.txt`.
- Sort students by average marks high to low.
- Add subject-wise class average.

## Checklist

- [ ] Menu repeats until Exit
- [ ] Add student works
- [ ] Name validation works
- [ ] Roll number uniqueness works
- [ ] Marks validation uses `try` / `except`
- [ ] Total, average, and grade are correct
- [ ] View all students handles empty list
- [ ] Search is case-insensitive
- [ ] Delete removes only the matching roll number
- [ ] Class report handles empty list
- [ ] Program does not crash on wrong input
- [ ] Code is split into functions
