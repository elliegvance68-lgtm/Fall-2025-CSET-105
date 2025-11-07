//assignment five
// 1. All numbers from 1 - 50 (descending)
console.log("Numbers from 50 down to 1:");
for (let i = 50; i >= 1; i--) {
  console.log(i);
}

// 2. All non-negative numbers less than 25 (descending)
console.log("Non-negative numbers less than 25 (descending):");
for (let i = 24; i >= 0; i--) {
  console.log(i);
}

// 3. All non-negative odd numbers less than 25 (descending)
console.log("Odd numbers less than 25 (descending):");
for (let i = 24; i >= 0; i--) {
  if (i % 2 !== 0) {
    console.log(i);
  }
}

// 4. All non-negative numbers divisible by 3 that are less than 25 (descending)
console.log("Numbers divisible by 3 less than 25 (descending):");
for (let i = 24; i >= 0; i--) {
  if (i % 3 === 0) {
    console.log(i);
  }
}

// 5. Multiples of 5 from 0 - 50 (descending)
console.log("Multiples of 5 from 50 down to 0:");
for (let i = 50; i >= 0; i--) {
  if (i % 5 === 0) {
    console.log(i);
  }
}

// 6. Multiples of 2 or 3, but not both (descending, up to 50)
console.log("Multiples of 2 or 3 but not both (descending, up to 50):");
for (let i = 50; i >= 1; i--) {
  if ((i % 2 === 0 || i % 3 === 0) && !(i % 2 === 0 && i % 3 === 0)) {
    console.log(i);
  }
}

// 7. Multiples of 2 and 3, but not multiples of 12 (descending, up to 100)
console.log("Multiples of 2 and 3 but not 12 (descending, up to 100):");
for (let i = 100; i >= 1; i--) {
  if (i % 2 === 0 && i % 3 === 0 && i % 12 !== 0) {
    console.log(i);
  }
}

