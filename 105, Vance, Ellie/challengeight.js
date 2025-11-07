function hcf(a, b) {
    while (b !== 0) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

console.log(hcf(24, 36)); 
console.log(hcf(100, 80)); 

