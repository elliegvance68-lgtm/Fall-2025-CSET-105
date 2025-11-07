// Our starting array
var numbers = [10, 20, 30, 40, 50, 60, 70];
console.log("Original array:", numbers);

// Function to remove element at a given index
function removeAtIndex(arr, index) {
    if (index >= 0 && index < arr.length) {
        var removed = arr.splice(index, 1); // removes element at index
        console.log(`Removed element: ${removed}`);
    } else {
        console.log("Invalid index");
    }
    return arr;
}

numbers = removeAtIndex(numbers, 4);

console.log("Array after removal:", numbers);
