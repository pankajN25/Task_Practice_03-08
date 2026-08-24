# Task 5 - Library Book Tracker

**This folder is yours.** Build the full program in `main.py`.

## Goal

Create a simple library program to manage books. The user can add books, issue
books, return books, search books, and view a library summary.

This task practices conditions, loops, functions, exception handling, lists,
dictionaries, and status changes.

## What the program should do

```text
Library Book Tracker

1. Add book
2. View all books
3. Search book
4. Issue book
5. Return book
6. Show library summary
7. Exit

Choose an option:
```

## Book Data

Store books in a list of dictionaries.

```python
books = [
    {
        "book_id": "B101",
        "title": "Python Basics",
        "author": "Amit Kumar",
        "copies": 3,
        "issued": 1,
    }
]
```

Available copies are calculated:

```python
available = book["copies"] - book["issued"]
```

## Requirements

1. Show a menu repeatedly until the user chooses Exit.
2. Add book with book ID, title, author, and total copies.
3. Book ID must be unique.
4. Title and author must be at least 3 characters.
5. Total copies must be greater than `0`.
6. Use `try` / `except` for copies input.
7. View all books with total copies, issued copies, and available copies.
8. Search by book ID, title, or author, case-insensitive.
9. Issue book by book ID.
10. Issue must fail if no copy is available.
11. Return book by book ID.
12. Return must fail if no copy is currently issued.
13. Show library summary:
    - total book titles
    - total copies
    - total issued copies
    - total available copies
    - books with zero available copies

## Function Structure

Create at least these functions:

```python
def show_menu():
    pass

def find_book(books, book_id):
    pass

def read_positive_int(message):
    pass

def add_book(books):
    pass

def view_books(books):
    pass

def search_books(books):
    pass

def issue_book(books):
    pass

def return_book(books):
    pass

def show_library_summary(books):
    pass
```

## Important Cases to Handle

- User enters text instead of copies.
- User tries to add duplicate book ID.
- User tries to issue a book with zero available copies.
- User tries to return a book that was not issued.
- User searches when no books exist.
- User selects an invalid menu option.

## Bonus

- Save library summary to `reports/library_summary.txt`.
- Add borrower name when issuing a book.
- Show most issued book.

## Checklist

- [ ] Menu repeats until Exit
- [ ] Book ID uniqueness works
- [ ] Copies validation uses `try` / `except`
- [ ] View all books shows available copies correctly
- [ ] Search works by ID, title, or author
- [ ] Issue book updates issued count
- [ ] Issue book prevents unavailable issue
- [ ] Return book updates issued count
- [ ] Return book prevents invalid return
- [ ] Library summary calculations are correct
- [ ] Empty book list is handled
- [ ] Program does not crash on wrong input
- [ ] Code is split into functions
