# Task 4 - Inventory Stock Manager

**This folder is yours.** Build the full program in `main.py`.

## Goal

Create a simple inventory program for a small shop. The user can add products,
increase stock, sell products, search products, and view a stock report.

This task gives practice with conditions, loops, functions, exception handling,
lists, dictionaries, and updating values safely.

## What the program should do

```text
Inventory Stock Manager

1. Add product
2. View all products
3. Search product
4. Add stock
5. Sell product
6. Show inventory report
7. Exit

Choose an option:
```

## Product Data

Store products in a list of dictionaries.

```python
products = [
    {
        "code": "P101",
        "name": "Notebook",
        "category": "Stationery",
        "price": 45.0,
        "quantity": 20,
    }
]
```

## Requirements

1. Show a menu repeatedly until the user chooses Exit.
2. Add product with product code, name, category, price, and quantity.
3. Product code must be unique.
4. Product name must be at least 3 characters.
5. Price must be greater than `0`.
6. Quantity cannot be negative.
7. Use `try` / `except` for price and quantity inputs.
8. View all products in a readable format.
9. Search product by code or name, case-insensitive.
10. Add stock by product code.
11. Sell product by product code.
12. Selling must not allow quantity to go below `0`.
13. Show inventory report:
    - total number of products
    - total stock quantity
    - total inventory value
    - product with highest value
    - products with quantity below `5`

## Function Structure

Create at least these functions:

```python
def show_menu():
    pass

def find_product(products, code):
    pass

def read_positive_float(message):
    pass

def read_non_negative_int(message):
    pass

def add_product(products):
    pass

def view_products(products):
    pass

def search_product(products):
    pass

def add_stock(products):
    pass

def sell_product(products):
    pass

def show_inventory_report(products):
    pass
```

## Important Cases to Handle

- User enters text instead of price or quantity.
- User tries to add duplicate product code.
- User tries to sell more items than available.
- User searches when no products exist.
- User enters an invalid menu option.
- Report should work even when inventory is empty.

## Bonus

- Save inventory report to `reports/inventory_report.txt`.
- Sort products by quantity low to high.
- Add category-wise inventory value.

## Checklist

- [ ] Menu repeats until Exit
- [ ] Product code uniqueness works
- [ ] Price validation uses `try` / `except`
- [ ] Quantity validation uses `try` / `except`
- [ ] Add stock updates the correct product
- [ ] Sell product updates the correct product
- [ ] Sell product prevents negative stock
- [ ] Search works by code or name
- [ ] Inventory report calculations are correct
- [ ] Empty product list is handled
- [ ] Program does not crash on wrong input
- [ ] Code is split into functions
