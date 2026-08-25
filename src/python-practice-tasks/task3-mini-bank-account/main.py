"""
Task 3 - Mini Bank Account Manager

Build a simple bank account manager.
"""


# ---------------------------------------------------------
# ACCOUNT DATA
# ---------------------------------------------------------

accounts = []


# ---------------------------------------------------------
# SHOW MENU
# ---------------------------------------------------------

def show_menu():
    print("\n" + "=" * 50)
    print("        Mini Bank Account Manager")
    print("=" * 50)
    print("1. Create account")
    print("2. Deposit money")
    print("3. Withdraw money")
    print("4. Check balance")
    print("5. View transaction history")
    print("6. View all accounts")
    print("7. Exit")
    print("=" * 50)

    return input("Choose an option: ").strip()


# ---------------------------------------------------------
# FIND ACCOUNT
# ---------------------------------------------------------

def find_account(accounts, account_number):

    for account in accounts:

        if account["account_number"] == account_number:
            return account

    return None


# ---------------------------------------------------------
# READ MONEY AMOUNT
# ---------------------------------------------------------

def read_amount(message):

    while True:

        try:

            amount = float(input(message))

            if amount < 0:
                print("Amount cannot be negative.")
                continue

            return amount

        except ValueError:

            print("Please enter a valid amount.")


# ---------------------------------------------------------
# 1. CREATE ACCOUNT
# ---------------------------------------------------------

def create_account(accounts):

    print("\n" + "=" * 50)
    print("                 CREATE ACCOUNT")
    print("=" * 50)

    account_number = input(
        "Enter account number: "
    ).strip()

    # Check duplicate account number
    if find_account(accounts, account_number) is not None:

        print("Account number already exists.")
        return

    # Get account holder name
    name = input(
        "Enter account holder name: "
    ).strip()

    # Validate name
    if len(name) < 3:

        print("Name must be at least 3 characters.")
        return

    # Get opening balance
    opening_balance = read_amount(
        "Enter opening balance: "
    )

    # Create account dictionary
    account = {
        "account_number": account_number,
        "name": name,
        "balance": opening_balance,
        "transactions": [
            f"Account created with opening balance "
            f"{opening_balance:.2f}"
        ]
    }

    # Add account to list
    accounts.append(account)

    print("\nAccount created successfully.")
    print(f"Account Number : {account_number}")
    print(f"Account Holder : {name}")
    print(f"Opening Balance: ₹{opening_balance:.2f}")


# ---------------------------------------------------------
# 2. DEPOSIT MONEY
# ---------------------------------------------------------

def deposit_money(accounts):

    print("\n" + "=" * 50)
    print("                  DEPOSIT MONEY")
    print("=" * 50)

    # Check if accounts exist
    if not accounts:

        print("No accounts available.")
        return

    account_number = input(
        "Enter account number: "
    ).strip()

    account = find_account(
        accounts,
        account_number
    )

    # Check account
    if account is None:

        print("Account number not found.")
        return

    # Read deposit amount
    amount = read_amount(
        "Enter deposit amount: "
    )

    # Deposit must be greater than 0
    if amount <= 0:

        print("Deposit amount must be greater than 0.")
        return

    # Update balance
    account["balance"] += amount

    # Add transaction
    account["transactions"].append(
        f"Deposited {amount:.2f}"
    )

    print("\nDeposit successful.")
    print(f"Deposited Amount: ₹{amount:.2f}")
    print(
        f"New Balance: ₹{account['balance']:.2f}"
    )


# ---------------------------------------------------------
# 3. WITHDRAW MONEY
# ---------------------------------------------------------

def withdraw_money(accounts):

    print("\n" + "=" * 50)
    print("                 WITHDRAW MONEY")
    print("=" * 50)

    # Check if accounts exist
    if not accounts:

        print("No accounts available.")
        return

    account_number = input(
        "Enter account number: "
    ).strip()

    account = find_account(
        accounts,
        account_number
    )

    # Check account
    if account is None:

        print("Account number not found.")
        return

    print(
        f"Available Balance: "
        f"₹{account['balance']:.2f}"
    )

    # Read withdrawal amount
    amount = read_amount(
        "Enter withdraw amount: "
    )

    # Withdrawal must be greater than 0
    if amount <= 0:

        print(
            "Withdrawal amount must be greater than 0."
        )

        return

    # Check sufficient balance
    if amount > account["balance"]:

        print("Insufficient balance.")
        return

    # Update balance
    account["balance"] -= amount

    # Add transaction
    account["transactions"].append(
        f"Withdrawn {amount:.2f}"
    )

    print("\nWithdrawal successful.")
    print(f"Withdrawn Amount: ₹{amount:.2f}")
    print(
        f"New Balance: ₹{account['balance']:.2f}"
    )


# ---------------------------------------------------------
# 4. CHECK BALANCE
# ---------------------------------------------------------

def check_balance(accounts):

    print("\n" + "=" * 50)
    print("                  CHECK BALANCE")
    print("=" * 50)

    # Check if accounts exist
    if not accounts:

        print("No accounts available.")
        return

    account_number = input(
        "Enter account number: "
    ).strip()

    account = find_account(
        accounts,
        account_number
    )

    # Check account
    if account is None:

        print("Account number not found.")
        return

    print()
    print(f"Account Number : {account['account_number']}")
    print(f"Account Holder : {account['name']}")
    print(
        f"Current Balance: "
        f"₹{account['balance']:.2f}"
    )


# ---------------------------------------------------------
# 5. VIEW TRANSACTION HISTORY
# ---------------------------------------------------------

def view_transactions(accounts):

    print("\n" + "=" * 50)
    print("              TRANSACTION HISTORY")
    print("=" * 50)

    # Check if accounts exist
    if not accounts:

        print("No accounts available.")
        return

    account_number = input(
        "Enter account number: "
    ).strip()

    account = find_account(
        accounts,
        account_number
    )

    # Check account
    if account is None:

        print("Account number not found.")
        return

    print()
    print(f"Account Number: {account['account_number']}")
    print(f"Account Holder: {account['name']}")
    print("-" * 50)

    if not account["transactions"]:

        print("No transactions found.")

        return

    for number, transaction in enumerate(
        account["transactions"],
        start=1
    ):

        print(f"{number}. {transaction}")


# ---------------------------------------------------------
# 6. VIEW ALL ACCOUNTS
# ---------------------------------------------------------

def view_all_accounts(accounts):

    print("\n" + "=" * 70)
    print("                     ALL ACCOUNTS")
    print("=" * 70)

    # Handle empty account list
    if not accounts:

        print("No accounts available.")
        return

    print(
        f"{'Account No.':<15}"
        f"{'Name':<25}"
        f"{'Balance':>15}"
    )

    print("-" * 70)

    for account in accounts:

        print(
            f"{account['account_number']:<15}"
            f"{account['name']:<25}"
            f"₹{account['balance']:>13.2f}"
        )

    print("-" * 70)


# ---------------------------------------------------------
# MAIN PROGRAM
# ---------------------------------------------------------

def main():

    while True:

        choice = show_menu()

        # Option 1
        if choice == "1":

            create_account(accounts)

        # Option 2
        elif choice == "2":

            deposit_money(accounts)

        # Option 3
        elif choice == "3":

            withdraw_money(accounts)

        # Option 4
        elif choice == "4":

            check_balance(accounts)

        # Option 5
        elif choice == "5":

            view_transactions(accounts)

        # Option 6
        elif choice == "6":

            view_all_accounts(accounts)

        # Option 7
        elif choice == "7":

            print()
            print(
                "Thank you for using "
                "Mini Bank Account Manager!"
            )

            print("Goodbye!")

            break

        # Invalid menu option
        else:

            print()
            print("Invalid option.")
            print("Please choose a number from 1 to 7.")


# ---------------------------------------------------------
# START PROGRAM
# ---------------------------------------------------------

if __name__ == "__main__":

    main()