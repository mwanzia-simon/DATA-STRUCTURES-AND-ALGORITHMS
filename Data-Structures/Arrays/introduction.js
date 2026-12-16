const arr = [12, 35, 67, 78, 95];
console.log("\n=========================");
console.log("ORIGINAL ARRAY");
console.log(arr);
console.log("=========================\n");

// Adding elements to an array
// Push - Inserts an element at the end of an array
console.log("\nADDING AN ELEMENT AT THE END")
const newLengthA = arr.push(45);
console.log({ arr, newLengthA });

console.log("\nADDING AN ELEMENT AT THE START")
// Unshift - Inserts an element at the start of an array and returns the new length of the array
const newLengthB = arr.unshift(15);
console.log({ arr, newLengthB });


console.log("\nREMOVING THE LAST ELEMENT")
// Removing elements from an array
// Pop - Removes the last element of an array and returns it
const lastElement = arr.pop();
console.log({ arr, lastElement });

console.log("\nREMOVING THE FIRST ELEMENT")
// Shift -Removes the first element of an array
const firstElement = arr.shift();
console.log({ arr, firstElement });
