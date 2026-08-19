# Task 2 - Number Guessing Game with Scoreboard

**This folder is yours.** Build the full program in `main.py`.

## Goal

Create a number guessing game with difficulty levels, limited attempts, hints,
score calculation, and a scoreboard.

This task practices `while` loops, `if` / `elif` / `else`, exception handling,
functions, and simple list/dictionary data.

## What the program should do

```text
Number Guessing Game

1. Play game
2. View scoreboard
3. Clear scoreboard
4. Exit

Choose an option:
```

## Difficulty Levels

| Difficulty | Number Range | Attempts |
|---|---:|---:|
| Easy | 1 to 20 | 6 |
| Medium | 1 to 50 | 7 |
| Hard | 1 to 100 | 8 |

Use Python's built-in `random` module.

```python
import random
secret_number = random.randint(1, 20)
```

## Requirements

1. Show a menu repeatedly until the user chooses Exit.
2. Ask player name before starting a game.
3. Ask difficulty: Easy, Medium, or Hard.
4. Generate a random secret number based on difficulty.
5. Use a `while` loop for guessing attempts.
6. Use `try` / `except` for guess input.
7. If guess is outside the difficulty range, show an error and do not count it
   as an attempt.
8. After each wrong valid guess, show:
   - `Too high`
   - `Too low`
9. Add one extra hint after 3 wrong attempts:
   - tell whether the secret number is even or odd
10. Game ends when:
    - user guesses correctly, or
    - attempts run out
11. Calculate score:
    - Easy win: `50 - attempts_used * 5`
    - Medium win: `100 - attempts_used * 8`
    - Hard win: `150 - attempts_used * 10`
    - Losing score: `0`
12. Store each game result in a scoreboard list.
13. View scoreboard should show player, difficulty, result, attempts used, and score.
14. Clear scoreboard should ask for confirmation before deleting results.

## Function Structure

Create at least these functions:

```python
def show_menu():
    pass

def choose_difficulty():
    pass

def read_guess(min_number, max_number):
    pass

def calculate_score(difficulty, attempts_used, won):
    pass

def play_game(scoreboard):
    pass

def view_scoreboard(scoreboard):
    pass

def clear_scoreboard(scoreboard):
    pass
```

You may add more functions if needed.

## Important Cases to Handle

- User enters text instead of a number.
- User enters a number outside the allowed range.
- User enters an invalid difficulty.
- User views scoreboard before any game is played.
- User clears scoreboard by mistake, so ask confirmation.
- Score should never be negative.

## Bonus

- Save scoreboard to `scores.txt`.
- Load old scores when the program starts.
- Show best score at the top.
- Add a Play Again option after each game.

## Checklist

- [ ] Menu repeats until Exit
- [ ] Difficulty selection works
- [ ] Random number range changes by difficulty
- [ ] Guess input uses `try` / `except`
- [ ] Invalid range guesses do not reduce attempts
- [ ] Too high / Too low hints work
- [ ] Even/Odd hint appears after 3 wrong attempts
- [ ] Game ends correctly on win
- [ ] Game ends correctly when attempts run out
- [ ] Score calculation is correct
- [ ] Scoreboard stores every game
- [ ] Scoreboard handles empty list
- [ ] Clear scoreboard asks confirmation
- [ ] Code is split into functions
