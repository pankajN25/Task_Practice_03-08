# Task 6 - Movie Ticket Booking

**This folder is yours.** Build the full program in `main.py`.

## Goal

Create a simple movie ticket booking program. The user can view shows, book
tickets, cancel tickets, view bookings, and see a sales summary.

This task is normal beginner level, but it has enough logic for 2 days of
practice because interns must validate seats, update availability, and track
bookings.

## What the program should do

```text
Movie Ticket Booking

1. View shows
2. Book ticket
3. View bookings
4. Cancel booking
5. Show sales summary
6. Exit

Choose an option:
```

## Starting Show Data

Create this list inside `main.py`:

```python
shows = [
    {"show_id": "S1", "movie": "Python Heroes", "time": "10:00 AM", "price": 150.0, "seats": 30},
    {"show_id": "S2", "movie": "Loop Masters", "time": "02:00 PM", "price": 200.0, "seats": 25},
    {"show_id": "S3", "movie": "Exception City", "time": "07:00 PM", "price": 250.0, "seats": 20},
]
```

Store bookings in a separate list.

```python
bookings = [
    {
        "booking_id": "BK1",
        "customer": "Rahul",
        "show_id": "S1",
        "tickets": 2,
        "total": 300.0,
    }
]
```

## Requirements

1. Show a menu repeatedly until the user chooses Exit.
2. View shows with show ID, movie, time, price, and available seats.
3. Book ticket by show ID.
4. Customer name must be at least 3 characters.
5. Number of tickets must be greater than `0`.
6. Use `try` / `except` for ticket count input.
7. Booking must fail if the show ID does not exist.
8. Booking must fail if requested tickets are more than available seats.
9. Successful booking should:
   - create a unique booking ID like `BK1`, `BK2`, `BK3`
   - reduce available seats
   - calculate total amount
   - save booking in the bookings list
10. View bookings should show all bookings.
11. Cancel booking by booking ID.
12. Cancel should:
    - remove the booking
    - add seats back to the correct show
13. Sales summary should show:
    - total bookings
    - total tickets sold
    - total revenue
    - show with highest tickets sold

## Function Structure

Create at least these functions:

```python
def show_menu():
    pass

def find_show(shows, show_id):
    pass

def find_booking(bookings, booking_id):
    pass

def read_positive_int(message):
    pass

def view_shows(shows):
    pass

def book_ticket(shows, bookings):
    pass

def view_bookings(bookings):
    pass

def cancel_booking(shows, bookings):
    pass

def show_sales_summary(shows, bookings):
    pass
```

## Important Cases to Handle

- User enters text instead of ticket count.
- User enters invalid show ID.
- User tries to book more seats than available.
- User tries to cancel a booking ID that does not exist.
- User views bookings when no bookings exist.
- Sales summary should work when there are no bookings.

## Bonus

- Save bookings to `reports/bookings.txt`.
- Add ticket categories: Silver, Gold, Premium.
- Add a 10% discount when booking 5 or more tickets.

## Checklist

- [ ] Menu repeats until Exit
- [ ] Shows display correctly
- [ ] Customer name validation works
- [ ] Ticket input uses `try` / `except`
- [ ] Invalid show ID is handled
- [ ] Booking prevents overbooking
- [ ] Booking creates unique booking ID
- [ ] Booking reduces seats correctly
- [ ] View bookings handles empty list
- [ ] Cancel booking restores seats correctly
- [ ] Sales summary calculations are correct
- [ ] Program does not crash on wrong input
- [ ] Code is split into functions
