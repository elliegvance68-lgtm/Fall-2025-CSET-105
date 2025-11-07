//optional parameter that finds the minimum of either 2 or 3 numbers

function findMin(a, b, c = null) {
    if (c === null) {
        
        return a < b ? a : b;
    } else {
        
        let minAB = a < b ? a : b;
        return minAB < c ? minAB : c;
    }
}

console.log(findMin(2,3,6));
console.log(findMin(60,90,80));
console.log(findMin (34,36));