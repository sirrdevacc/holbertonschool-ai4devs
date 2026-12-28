# AI Debugging Log

## Bug 1 – bug1.py

**AI Diagnosis:**
The function calculates the correct starting index using `len(items) - n`, but adds 1 when slicing the list. This causes the first requested item to be skipped.

**Suggested Fix:**
Change `return items[start + 1:]` to `return items[start:]`.

**Alternative Fixes Tested:** None.

**Result:**
The corrected slice was tested successfully and returned [30, 40, 50] for the input [10, 20, 30, 40, 50] with n = 3.

Example:
Input: [10, 20, 30, 40, 50], n = 3
Expected output: [30, 40, 50]

---

## Bug 2 – bug2.py

**AI Diagnosis:**
The function attempts to divide the total by the number of elements. When the input list is empty, its length is zero, causing a ZeroDivisionError.

**Suggested Fix:**
Check whether the list is empty before performing the division:

```python
if not numbers:
    raise ValueError("Cannot calculate the average of an empty list")
---

## Bug 3 – bug3.js

**AI Diagnosis:**
The discount amount is calculated correctly, but it is added to the original price instead of being subtracted.

**Suggested Fix:**
Change `price + discount` to `price - discount`.

**Alternative Fixes Tested:** None.

**Result:**
The corrected function was tested successfully and returned 80 for a price of 100 with a 20% discount.

Example:
Price: 100
Discount: 20%
Expected final price: 80

---

## Bug 4 – bug4.js

**AI Diagnosis:**
The total variable is initialized as a string ("0"). JavaScript uses string concatenation instead of numerical addition.

**Suggested Fix:**
Change `let total = "0";` to `let total = 0;`.

**Alternative Fixes Tested:** None.

**Result:**
The corrected function was tested successfully and returned 60 for the input [10, 20, 30].

---

## Bug 5 – bug5.c

**AI Diagnosis:**
The multiplication statement inside the square function is missing a semicolon, causing a C syntax error.

**Suggested Fix:**
Change `int result = number * number` to `int result = number * number;`.

**Alternative Fixes Tested:** None.

**Result:**
The corrected C program compiled successfully using GCC and executed successfully, printing Square: 25.

Example:
Input: 5
Expected output: Square: 25
