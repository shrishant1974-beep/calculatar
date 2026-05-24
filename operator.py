while True:
  print("\n****** CALCULATOR *******")
  print("1. Addition")
  print("2. Subtraction")
  print("3. Multiplication")
  print("4. Division")
  print("5. Exit")

  try:
    choice = int(input("Enter the choice (1-5): "))
  except ValueError:
    print("Invalid choice — please enter a number between 1 and 5.")
    continue

  if choice == 5:
    print("Goodbye!")
    break

  if choice not in (1, 2, 3, 4):
    print("Wrong choice — select 1 through 5.")
    continue

  try:
    a = float(input("Enter the first number: "))
    b = float(input("Enter the second number: "))
  except ValueError:
    print("Invalid input — please enter numeric values.")
    continue

  if choice == 1:
    print(f"{a} + {b} = {a + b}")
  elif choice == 2:
    print(f"{a} - {b} = {a - b}")
  elif choice == 3:
    print(f"{a} * {b} = {a * b}")
  elif choice == 4:
    try:
      print(f"{a} / {b} = {a / b}")
    except ZeroDivisionError:
      print("Error: Division by zero is not allowed.")
