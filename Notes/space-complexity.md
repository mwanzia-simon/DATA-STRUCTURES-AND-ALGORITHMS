# Space Complexity

## 1. What is Space Complexity?

Space complexity is the amount of memory an algorithm needs to execute as the input size grows.

In simple terms, it tells us **how much memory an algorithm uses**.

Memory can be used for:
- Variables
- Arrays and lists
- Objects
- Data structures
- Function calls (recursion)

We use **Big O notation** to describe space complexity.

## 2. Types of Space Complexity

There are two important concepts:

### A. Input Space
Memory used to store the input provided to an algorithm.

Example:
```javascript
const numbers = [1, 2, 3, 4, 5];
```
The array occupies memory to store its 5 elements.

### B. Auxiliary Space
Extra memory used by an algorithm apart from the input.

Example:
```javascript
function sum(a, b) {
    let result = a + b;
    return result;
}
```
The variable `result` uses a constant amount of extra memory.

**Important:** When discussing auxiliary space, we focus on the additional memory an algorithm creates while executing.

## 3. Common Space Complexities

### O(1) – Constant Space

The memory usage stays the same regardless of input size.

Example:
```javascript
function getFirst(arr) {
    return arr[0];
}
```
Whether the array has 5 or 1,000 elements, the algorithm uses the same amount of extra memory.

### O(n) – Linear Space

Memory usage grows proportionally with the input size.

Example:
```javascript
function createCopy(arr) {
    let copy = [];

    for (let num of arr) {
        copy.push(num);
    }

    return copy;
}
```
If the input has 5 elements, the new array stores 5 elements.

If the input has 100 elements, it stores 100 elements.

Therefore, space complexity is **O(n)**.

### O(n²) – Quadratic Space

Memory usage grows proportionally to the square of the input size.

Example:
```javascript
function createMatrix(n) {
    let matrix = [];

    for (let i = 0; i < n; i++) {
        matrix[i] = [];

        for (let j = 0; j < n; j++) {
            matrix[i][j] = 0;
        }
    }

    return matrix;
}
```
For an input of size `n`, the matrix stores `n × n` elements.

Therefore, space complexity is **O(n²)**.

## 4. Recursion and Space Complexity

Recursive functions use memory through the **call stack**.

Each function call occupies memory until it finishes executing.

Example:
```javascript
function countdown(n) {
    if (n === 0) return;

    countdown(n - 1);
}
```

If `n = 5`, the function makes 5 recursive calls before reaching the base case.

Each call occupies stack memory.

Therefore, space complexity is **O(n)**.

## 5. How to Calculate Space Complexity

Follow these steps:

1. Identify variables created by the algorithm.
2. Check whether arrays, objects or other data structures are created.
3. Look for recursive function calls.
4. Determine how memory changes as input size increases.
5. Express the result using Big O notation.

## 6. Time Complexity vs Space Complexity

| Time Complexity | Space Complexity |
|---|---|
| Measures execution time growth | Measures memory usage growth |
| Focuses on operations | Focuses on memory |
| Describes how runtime grows | Describes how memory grows |

Both help us evaluate the efficiency of an algorithm.

## 7. Quick Summary

| Complexity | Meaning | Example |
|---|---|---|
| O(1) | Constant memory | Single variable |
| O(n) | Linear memory | Copying an array |
| O(n²) | Quadratic memory | Creating an n × n matrix |
| O(log n) | Logarithmic memory | Recursive binary search |

## 8. Practice Questions

Try determining the auxiliary space complexity of these algorithms:

**Question 1**
```javascript
function getLast(arr) {
    return arr[arr.length - 1];
}
```

**Question 2**
```javascript
function doubleArray(arr) {
    let result = [];

    for (let num of arr) {
        result.push(num * 2);
    }

    return result;
}
```

**Question 3**
```javascript
function calculate(n) {
    let a = 10;
    let b = 20;
    let c = a + b;

    return c * n;
}
```

### Answers

1. O(1) – No additional memory that grows with input size.
2. O(n) – Creates a new array proportional to the input size.
3. O(1) – Uses a fixed number of variables.

---

**Key takeaway:** Space complexity helps us understand how much memory an algorithm needs as the input grows. A good algorithm should use memory efficiently while solving a problem correctly.