"""
Task 2 - Number Guessing Game with Scoreboard

Read README.md in this folder before coding.
Build the program here.
"""

import random


def show_menu():
    print("\nNumber Guessing Game")
    print("1. Play game")
    print("2. View scoreboard")
    print("3. Clear scoreboard")
    print("4. Exit")

    return input("Choose an option: ").strip()


def choose_difficulty():
    difficulties = {
        "1": ("Easy", 1, 20, 6),
        "2": ("Medium", 1, 50, 7),
        "3": ("Hard", 1, 100, 8)
    }

    while True:
        print("\nChoose difficulty:")
        print("1. Easy")
        print("2. Medium")
        print("3. Hard")

        choice = input("Enter your choice: ").strip()

        if choice in difficulties:
            return difficulties[choice]

        print("Invalid difficulty. Please choose 1, 2, or 3.")


def read_guess(min_number, max_number):
    while True:
        try:
            guess = int(
                input(f"Enter your guess ({min_number}-{max_number}): ")
            )

            if guess < min_number or guess > max_number:
                print(
                    f"Please enter a number between "
                    f"{min_number} and {max_number}."
                )
                continue

            return guess

        except ValueError:
            print("Please enter a valid number.")


def calculate_score(difficulty, attempts_used, won):
    if not won:
        return 0

    if difficulty == "Easy":
        score = 50 - (attempts_used * 5)

    elif difficulty == "Medium":
        score = 100 - (attempts_used * 8)

    else:
        score = 150 - (attempts_used * 10)

    return max(score, 0)


def play_game(scoreboard):
    player_name = input("\nEnter your name: ").strip()

    if not player_name:
        player_name = "Player"

    difficulty, min_number, max_number, max_attempts = choose_difficulty()

    secret_number = random.randint(min_number, max_number)

    attempts_used = 0
    won = False

    print(f"\nHello {player_name}!")
    print(f"You selected {difficulty} difficulty.")
    print(f"Guess a number between {min_number} and {max_number}.")
    print(f"You have {max_attempts} attempts.")

    while attempts_used < max_attempts:

        guess = read_guess(min_number, max_number)

        attempts_used += 1

        if guess == secret_number:
            won = True
            print("\nCongratulations!")
            print(f"You guessed the number in {attempts_used} attempts.")
            break

        elif guess > secret_number:
            print("Too high")

        else:
            print("Too low")

        remaining_attempts = max_attempts - attempts_used
        print(f"Attempts remaining: {remaining_attempts}")

        if attempts_used == 3:
            if secret_number % 2 == 0:
                print("Hint: The secret number is even.")
            else:
                print("Hint: The secret number is odd.")

    if not won:
        print("\nGame over!")
        print(f"The secret number was {secret_number}.")

    score = calculate_score(difficulty, attempts_used, won)

    result = "Won" if won else "Lost"

    scoreboard.append({
        "player": player_name,
        "difficulty": difficulty,
        "result": result,
        "attempts": attempts_used,
        "score": score
    })

    print(f"Result: {result}")
    print(f"Attempts used: {attempts_used}")
    print(f"Score: {score}")


def view_scoreboard(scoreboard):
    print("\nScoreboard")

    if not scoreboard:
        print("No games played yet.")
        return

    print("-" * 65)
    print(
        f"{'Player':<15}"
        f"{'Difficulty':<15}"
        f"{'Result':<10}"
        f"{'Attempts':<10}"
        f"{'Score':<10}"
    )
    print("-" * 65)

    for game in scoreboard:
        print(
            f"{game['player']:<15}"
            f"{game['difficulty']:<15}"
            f"{game['result']:<10}"
            f"{game['attempts']:<10}"
            f"{game['score']:<10}"
        )

    print("-" * 65)


def clear_scoreboard(scoreboard):
    if not scoreboard:
        print("\nScoreboard is already empty.")
        return

    confirmation = input(
        "\nAre you sure you want to clear the scoreboard? (y/n): "
    ).strip().lower()

    if confirmation == "y":
        scoreboard.clear()
        print("Scoreboard cleared.")
    else:
        print("Scoreboard was not cleared.")


def main():
    scoreboard = []

    while True:
        choice = show_menu()

        if choice == "1":
            play_game(scoreboard)

        elif choice == "2":
            view_scoreboard(scoreboard)

        elif choice == "3":
            clear_scoreboard(scoreboard)

        elif choice == "4":
            print("\nThank you for playing!")
            break

        else:
            print("\nInvalid option. Please choose 1, 2, 3, or 4.")


if __name__ == "__main__":
    main()