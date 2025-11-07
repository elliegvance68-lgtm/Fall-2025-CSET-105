function nthTerm(n) {
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
    }
    return result;
}

for (let i = 1; i <= 6; i++) {
    console.log(nthTerm(i));
}

