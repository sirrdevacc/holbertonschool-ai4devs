# Bug Snippets – Intended Behavior

## Bug 1 – bug1.py
**Intended Behavior**: Return the last n items of a list.
**Issue Type**: Off-by-one error.
**Notes**: The function skips the first item in the requested slice.

## Bug 2 – bug2.py
**Intended Behavior**: Calculate the average of a list of numbers.
**Issue Type**: Runtime exception.
**Notes**: The function does not handle an empty list, causing division by zero.

## Bug 3 – bug3.js
**Intended Behavior**: Calculate the final price after applying a discount.
**Issue Type**: Logical error.
**Notes**: The function adds the discount instead of subtracting it.

## Bug 4 – bug4.js
**Intended Behavior**: Add numeric prices and return their total.
**Issue Type**: Data type misuse.
**Notes**: The prices are strings instead of numbers.

## Bug 5 – bug5.c
**Intended Behavior**: Calculate and print the square of an integer.
**Issue Type**: Syntax error.
**Notes**: A semicolon is missing after the square calculation.
