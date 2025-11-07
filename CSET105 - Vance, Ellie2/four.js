//assignment four

// 1. All numbers from 1 - 50
console.log("Numbers from 1 - 50:");
for (let i = 1; i <= 50; i++) {
  console.log(i);
}

// 2. All non-negative numbers less than 25
console.log("Non-negative numbers less than 25:");
for (let i = 0; i < 25; i++) {
  console.log(i);
}

// 3. All non-negative odd numbers less than 25
console.log("Odd numbers less than 25:");
for (let i = 0; i < 25; i++) {
  if (i % 2 !== 0) {
    console.log(i);
  }
}

// 4. All non-negative numbers divisible by 3 that are less than 25
console.log("Numbers divisible by 3 less than 25:");
for (let i = 0; i < 25; i++) {
  if (i % 3 === 0) {
    console.log(i);
  }
}

// 5. Multiples of 5 from 0 - 50
console.log("Multiples of 5 from 0 - 50:");
for (let i = 0; i <= 50; i++) {
  if (i % 5 === 0) {
    console.log(i);
  }
}

// 6. Multiples of 2 or 3, but not both (up to 50)
console.log("Multiples of 2 or 3 but not both (up to 50):");
for (let i = 1; i <= 50; i++) {
  if ((i % 2 === 0 || i % 3 === 0) && !(i % 2 === 0 && i % 3 === 0)) {
    console.log(i);
  }
}

// 7. Multiples of 2 and 3, but not multiples of 12 (up to 100)
console.log("Multiples of 2 and 3, but not 12 (up to 100):");
for (let i = 1; i <= 100; i++) {
  if (i % 2 === 0 && i % 3 === 0 && i % 12 !== 0) {
    console.log(i);
  }
}
