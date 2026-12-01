# Time Complexity

## 1. What is Time Complexity?

Time complexity describes how the execution time of an algorithm grows as the input size increases.

In simple terms, it helps us understand **how efficient an algorithm is in terms of time**.

We use **Big O notation** to describe time complexity.

Important: Time complexity does not measure the exact number of seconds an algorithm takes. It describes how the number of operations grows with input size.

## 2. What is Big O Notation?

Big O notation describes the upper bound of an algorithm's growth rate as the input size increases.

We use `n` to represent the size of the input.

For example:
- If an array has 5 elements, n = 5.
- If an array has 100 elements, n = 100.

## 3. Common Time Complexities

### A. O(1) – Constant Time

The execution time remains constant regardless of the input size.

Example:

```javascript
function getFirst(arr) {
    return arr[0];
}
```

The algorithm accesses the first element directly.

Whether the array contains 5 or 10,000 elements, it performs the same operation.

### B. O(n) – Linear Time

Execution time grows proportionally with the input size.

Example:

```javascript
function printNumbers(arr) {
    for (let num of arr) {
        console.log(num);
    }
}
```

If the array contains 5 elements, the loop runs 5 times.

If it contains 100 elements, the loop runs 100 times.

Therefore, time complexity is **O(n)**.

### C. O(n²) – Quadratic Time

Execution time grows proportionally to the square of the input size.

This commonly occurs when using nested loops.

Example:

```javascript
function printPairs(arr) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length; j++) {
            console.log(arr[i], arr[j]);
        }
    }
}
```

If the array contains 3 elements:
- Outer loop runs 3 times.
- Inner loop runs 3 times for each outer iteration.
- Total operations = 3 × 3 = 9.

If n = 100, total operations = 10,000.

Therefore, time complexity is **O(n²)**.

### D. O(log n) – Logarithmic Time

Execution time grows slowly as the input size increases.

This happens when an algorithm repeatedly reduces the problem size, often by half.

Example: Binary Search.

```javascript
function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);

        if (arr[mid] === target) return mid;

        if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return -1;
}
```

Binary search eliminates half of the remaining search space after each iteration.

Therefore, time complexity is **O(log n)**.

Note: Binary search requires a sorted array.

### E. O(n log n) – Linearithmic Time

This complexity commonly appears in efficient sorting algorithms.

Example: Merge Sort.

The algorithm divides the array into smaller parts, sorts them, and merges them.

Its time complexity is **O(n log n)**.

### F. O(2ⁿ) – Exponential Time

Execution time doubles with each additional input element.

Example:

```javascript
function fibonacci(n) {
    if (n <= 1) return n;

    return fibonacci(n - 1) + fibonacci(n - 2);
}
```

This recursive implementation repeatedly creates two more recursive calls.

Its time complexity is **O(2ⁿ)**.

### G. O(n!) – Factorial Time

Execution time grows extremely quickly as the input size increases.

This commonly appears in algorithms that generate all possible permutations.

For example, generating every possible arrangement of n elements can require O(n!) operations.

## 4. Big O Complexity Ranking

From most efficient to least efficient (for sufficiently large n):

1. O(1) – Constant
2. O(log n) – Logarithmic
3. O(n) – Linear
4. O(n log n) – Linearithmic
5. O(n²) – Quadratic
6. O(2ⁿ) – Exponential
7. O(n!) – Factorial

## 5. How to Calculate Time Complexity

Follow these steps:

1. Identify the input size (usually represented by n).
2. Count how many times the main operations execute.
3. Examine loops and nested loops.
4. Check whether the input size is reduced during execution.
5. Remove constants and less significant terms.
6. Express the result using Big O notation.

### Example: Removing Constants

```javascript
function calculate(arr) {
    for (let i = 0; i < arr.length; i++) {
        console.log(arr[i]);
    }

    for (let i = 0; i < arr.length; i++) {
        console.log(arr[i]);
    }
}
```

The first loop executes n times.

The second loop also executes n times.

Total operations = n + n = 2n.

In Big O notation, we remove constants.

Therefore:

**O(2n) = O(n)**

### Example: Removing Lower-Order Terms

Suppose an algorithm performs:

n² + n + 5 operations.

We keep only the fastest-growing term.

Therefore:

**O(n² + n + 5) = O(n²)**

## 6. Best, Average and Worst Cases

An algorithm can have different execution times depending on the input.

### Best Case
The minimum number of operations required.

### Average Case
The expected number of operations for typical inputs.

### Worst Case
The maximum number of operations required for a given input size.

Example: Linear Search.

```javascript
function search(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i;
        }
    }

    return -1;
}
```

- Best case: O(1) – Target is the first element.
- Average case: O(n) – Target is somewhere in the middle.
- Worst case: O(n) – Target is the last element or does not exist.

## 7. Time Complexity vs Space Complexity

| Time Complexity | Space Complexity |
|---|---|
| Measures execution time growth | Measures memory usage growth |
| Focuses on operations | Focuses on memory |
| Helps evaluate speed efficiency | Helps evaluate memory efficiency |

Both are important when designing efficient algorithms.

## 8. Practice Questions

Determine the time complexity of each algorithm.

### Question 1

```javascript
function getElement(arr) {
    return arr[2];
}
```

### Question 2

```javascript
function printArray(arr) {
    for (let num of arr) {
        console.log(num);
    }
}
```

### Question 3

```javascript
function printMatrix(arr) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length; j++) {
            console.log(i, j);
        }
    }
}
```

### Question 4

```javascript
function countDown(n) {
    while (n > 0) {
        console.log(n);
        n = Math.floor(n / 2);
    }
}
```

### Question 5

```javascript
function calculate(arr) {
    for (let num of arr) {
        console.log(num);
    }

    for (let num of arr) {
        console.log(num);
    }
}
```

### Answers

1. O(1) – Direct array access.
2. O(n) – One loop through the array.
3. O(n²) – Two nested loops.
4. O(log n) – Input is divided by 2 each iteration.
5. O(n) – Two separate linear loops, with constants removed.

---

## 9. Key Takeaway

Time complexity helps us understand how an algorithm performs as the input grows.

When solving DSA problems, always think about:

- How many operations does my algorithm perform?
- Does it use loops or nested loops?
- Can I reduce the number of operations?
- Is there a more efficient approach?

**Remember:** The goal is not just to write code that works, but to write code that works efficiently.