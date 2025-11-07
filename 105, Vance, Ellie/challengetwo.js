//implements a function that finds the minmum of three numbers

function findMin3(a, b, c) {
    if (a < b && a < c) {
        return a;
    } else if (b < c) {
        return b;
    } else {
        return c;
    }
}

console.log (findMin3 (60,70,20));
console.log (findMin3 (23,45,91));
console.log (findMin3 (12,72,2));