# Fix Validation Report

## Bug 1 – bug1_fixed.py
- **Input:** [10, 20, 30, 40, 50], n = 3
- **Expected Output:** [30, 40, 50]
- **Actual Output:** [30, 40, 50]
- **Result:** PASS

## Bug 2 – bug2_fixed.py
- **Input:** Empty list []
- **Expected Output:** ValueError
- **Actual Output:** ValueError with the expected error message
- **Additional Test:** [10, 20, 30]
- **Expected Output:** 20
- **Actual Output:** 20
- **Result:** PASS
- **Manual Tweaks:** Added exception handling in main().

## Bug 3 – bug3_fixed.js
- **Input:** price = 100, discountPercent = 20
- **Expected Output:** 80
- **Actual Output:** 80
- **Result:** PASS

## Bug 4 – bug4_fixed.js
- **Input:** [10, 20, 30]
- **Expected Output:** 60
- **Actual Output:** 60
- **Result:** PASS

## Bug 5 – bug5_fixed.c
- **Input:** number = 5
- **Expected Output:** 25
- **Actual Output:** 25
- **Compilation:** Successful using GCC
- **Result:** PASS
