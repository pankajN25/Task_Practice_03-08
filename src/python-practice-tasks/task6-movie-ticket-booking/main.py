"""
Task 6 - Movie Ticket Booking

Build a simple movie ticket booking program.
"""


# ---------------------------------------------------------
# SHOW DATA
# ---------------------------------------------------------

shows = [
    {
        "show_id": "S1",
        "movie": "Python Heroes",
        "time": "10:00 AM",
        "price": 150.0,
        "seats": 30
    },
    {
        "show_id": "S2",
        "movie": "Loop Masters",
        "time": "02:00 PM",
        "price": 200.0,
        "seats": 25
    },
    {
        "show_id": "S3",
        "movie": "Exception City",
        "time": "07:00 PM",
        "price": 250.0,
        "seats": 20
    }
]


# ---------------------------------------------------------
# BOOKING DATA
# ---------------------------------------------------------

bookings = []


# ---------------------------------------------------------
# SHOW MENU
# ---------------------------------------------------------

def show_menu():
    print()
    print("=" * 50)
    print("           Movie Ticket Booking")
    print("=" * 50)
    print("1. View shows")
    print("2. Book ticket")
    print("3. View bookings")
    print("4. Cancel booking")
    print("5. Show sales summary")
    print("6. Exit")
    print("=" * 50)

    return input("Choose an option: ").strip()


# ---------------------------------------------------------
# FIND SHOW
# ---------------------------------------------------------

def find_show(shows, show_id):
    for show in shows:
        if show["show_id"] == show_id:
            return show

    return None


# ---------------------------------------------------------
# FIND BOOKING
# ---------------------------------------------------------

def find_booking(bookings, booking_id):
    for booking in bookings:
        if booking["booking_id"] == booking_id:
            return booking

    return None


# ---------------------------------------------------------
# READ POSITIVE INTEGER
# ---------------------------------------------------------

def read_positive_int(message):
    while True:
        try:
            number = int(input(message))

            if number <= 0:
                print("Please enter a number greater than 0.")
                continue

            return number

        except ValueError:
            print("Please enter a valid number.")


# ---------------------------------------------------------
# 1. VIEW SHOWS
# ---------------------------------------------------------

def view_shows(shows):
    print()
    print("=" * 70)
    print("                     AVAILABLE SHOWS")
    print("=" * 70)

    if not shows:
        print("No shows available.")
        return

    for show in shows:
        print(f"Show ID         : {show['show_id']}")
        print(f"Movie           : {show['movie']}")
        print(f"Time            : {show['time']}")
        print(f"Price           : ₹{show['price']:.2f}")
        print(f"Available Seats : {show['seats']}")
        print("-" * 70)


# ---------------------------------------------------------
# 2. BOOK TICKET
# ---------------------------------------------------------

def book_ticket(shows, bookings):
    print()
    print("=" * 50)
    print("                 BOOK TICKET")
    print("=" * 50)

    customer = input("Enter customer name: ").strip()

    if len(customer) < 3:
        print("Customer name must be at least 3 characters.")
        return

    view_shows(shows)

    show_id = input("\nEnter show ID: ").strip().upper()

    show = find_show(shows, show_id)

    if show is None:
        print("Invalid show ID.")
        return

    if show["seats"] == 0:
        print("Sorry, this show is sold out.")
        return

    print()
    print(f"Movie            : {show['movie']}")
    print(f"Time             : {show['time']}")
    print(f"Price per ticket : ₹{show['price']:.2f}")
    print(f"Available seats  : {show['seats']}")

    tickets = read_positive_int("Enter number of tickets: ")

    if tickets > show["seats"]:
        print(
            f"Booking failed. Only {show['seats']} "
            f"seats are available."
        )
        return

    total = tickets * show["price"]

    booking_id = f"BK{len(bookings) + 1}"

    booking = {
        "booking_id": booking_id,
        "customer": customer,
        "show_id": show_id,
        "tickets": tickets,
        "total": total
    }

    bookings.append(booking)

    show["seats"] -= tickets

    print()
    print("=" * 50)
    print("             BOOKING SUCCESSFUL")
    print("=" * 50)
    print(f"Booking ID      : {booking_id}")
    print(f"Customer        : {customer}")
    print(f"Movie           : {show['movie']}")
    print(f"Time            : {show['time']}")
    print(f"Tickets         : {tickets}")
    print(f"Total Amount    : ₹{total:.2f}")
    print(f"Remaining Seats : {show['seats']}")
    print("=" * 50)


# ---------------------------------------------------------
# 3. VIEW BOOKINGS
# ---------------------------------------------------------

def view_bookings(bookings):
    print()
    print("=" * 70)
    print("                       BOOKINGS")
    print("=" * 70)

    if not bookings:
        print("No bookings found.")
        return

    for booking in bookings:
        print(f"Booking ID : {booking['booking_id']}")
        print(f"Customer   : {booking['customer']}")
        print(f"Show ID    : {booking['show_id']}")
        print(f"Tickets    : {booking['tickets']}")
        print(f"Total      : ₹{booking['total']:.2f}")
        print("-" * 70)


# ---------------------------------------------------------
# 4. CANCEL BOOKING
# ---------------------------------------------------------

def cancel_booking(shows, bookings):
    print()
    print("=" * 50)
    print("                CANCEL BOOKING")
    print("=" * 50)

    if not bookings:
        print("No bookings available to cancel.")
        return

    view_bookings(bookings)

    booking_id = input(
        "\nEnter booking ID to cancel: "
    ).strip().upper()

    booking = find_booking(bookings, booking_id)

    if booking is None:
        print("Booking ID not found.")
        return

    show = find_show(shows, booking["show_id"])

    if show is not None:
        show["seats"] += booking["tickets"]

    bookings.remove(booking)

    print()
    print("Booking cancelled successfully.")
    print(f"Booking ID     : {booking_id}")
    print(f"Seats restored : {booking['tickets']}")


# ---------------------------------------------------------
# 5. SALES SUMMARY
# ---------------------------------------------------------

def show_sales_summary(shows, bookings):
    print()
    print("=" * 60)
    print("                    SALES SUMMARY")
    print("=" * 60)

    if not bookings:
        print("Total bookings     : 0")
        print("Total tickets sold : 0")
        print("Total revenue      : ₹0.00")
        print("Top show           : No sales yet.")
        return

    total_bookings = len(bookings)

    total_tickets = 0

    for booking in bookings:
        total_tickets += booking["tickets"]

    total_revenue = 0

    for booking in bookings:
        total_revenue += booking["total"]

    tickets_by_show = {}

    for booking in bookings:
        show_id = booking["show_id"]

        if show_id not in tickets_by_show:
            tickets_by_show[show_id] = 0

        tickets_by_show[show_id] += booking["tickets"]

    highest_show_id = max(
        tickets_by_show,
        key=tickets_by_show.get
    )

    highest_show = find_show(
        shows,
        highest_show_id
    )

    highest_tickets = tickets_by_show[highest_show_id]

    print(f"Total bookings     : {total_bookings}")
    print(f"Total tickets sold : {total_tickets}")
    print(f"Total revenue      : ₹{total_revenue:.2f}")

    if highest_show is not None:
        print(
            f"Top show           : {highest_show['movie']} "
            f"({highest_tickets} tickets sold)"
        )


# ---------------------------------------------------------
# MAIN PROGRAM
# ---------------------------------------------------------

def main():

    while True:

        choice = show_menu()

        if choice == "1":
            view_shows(shows)

        elif choice == "2":
            book_ticket(shows, bookings)

        elif choice == "3":
            view_bookings(bookings)

        elif choice == "4":
            cancel_booking(shows, bookings)

        elif choice == "5":
            show_sales_summary(shows, bookings)

        elif choice == "6":
            print()
            print("Thank you for using Movie Ticket Booking!")
            print("Goodbye!")
            break

        else:
            print()
            print("Invalid option.")
            print("Please choose a number from 1 to 6.")


# ---------------------------------------------------------
# START PROGRAM
# ---------------------------------------------------------

if __name__ == "__main__":
    main()