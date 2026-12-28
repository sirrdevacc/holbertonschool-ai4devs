# Bug 2: Runtime exception

def calculate_average(numbers):
    """Calculate the average of a list."""
    total = sum(numbers)
    return total / len(numbers)


values = []
print(calculate_average(values))
