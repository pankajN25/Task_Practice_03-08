# Task 3 - Mini Bank Account Manager

**This folder is yours.** Build the full program in `main.py`.

## Goal

Create a simple bank account manager where a user can create accounts, deposit
money, withdraw money, check balance, and view transaction history.

This is still a beginner task, but it is slightly harder because the program
must update account balances correctly and keep transaction records.

## What the program should do

```text
Mini Bank Account Manager

1. Create account
2. Deposit money
3. Withdraw money
4. Check balance
5. View transaction history
6. View all accounts
7. Exit

Choose an option:
```

## Account Data

Store accounts in a list of dictionaries.

```python
accounts = [
    {
        "account_number": "1001",
        "name": "Priya Singh",
        "balance": 2500.0,
        "transactions": [
            "Account created with opening balance 2500.0"
        ],
    }
]
```

## Requirements

1. Show a menu repeatedly until the user chooses Exit.
2. Create account with:
   - account holder name
   - unique account number
   - opening balance
3. Name must be at least 3 characters.
4. Account number must be unique.
5. Opening balance cannot be negative.
6. Deposit amount must be greater than `0`.
7. Withdraw amount must be greater than `0`.
8. Withdrawal must not allow balance to go below `0`.
9. Use `try` / `except` for all money inputs.
10. Check balance by account number.
11. View transaction history for one account.
12. View all accounts with account number, name, and balance.
13. Handle empty account list properly.

## Function Structure

Create at least these functions:

```python
def show_menu():
    pass

def find_account(accounts, account_number):
    pass

def read_amount(message):
    pass

def create_account(accounts):
    pass

def deposit_money(accounts):
    pass

def withdraw_money(accounts):
    pass

def check_balance(accounts):
    pass

def view_transactions(accounts):
    pass

def view_all_accounts(accounts):
    pass
```

You may add more functions if needed.

## Important Cases to Handle

- User enters text instead of amount.
- User enters negative amount.
- User tries to create duplicate account number.
- User tries to withdraw more than available balance.
- User enters an account number that does not exist.
- User views accounts when no account exists.
- Program should return to menu after each action.

## Example Flow

```text
Enter account number: 1001
Enter name: Priya Singh
Enter opening balance: 2000
Account created successfully.

Enter account number: 1001
Enter deposit amount: 500
Deposit successful. New balance: 2500.0

Enter account number: 1001
Enter withdraw amount: 3000
Insufficient balance.
```

## Bonus

- Save transactions to `transactions.txt`.
- Add minimum balance rule of `500`.
- Add transfer money from one account to another.
- Show total money across all accounts.

## Checklist

- [ ] Menu repeats until Exit
- [ ] Create account validates name
- [ ] Account number is unique
- [ ] Money inputs use `try` / `except`
- [ ] Opening balance cannot be negative
- [ ] Deposit updates correct account
- [ ] Withdraw updates correct account
- [ ] Withdraw prevents insufficient balance
- [ ] Balance check works
- [ ] Transaction history records account creation, deposits, and withdrawals
- [ ] View all accounts handles empty list
- [ ] Invalid account number is handled
- [ ] Program does not crash on wrong input
- [ ] Code is split into functions
