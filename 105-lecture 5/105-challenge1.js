const arrays = [[1, 2], [3, 4], [5, 6]];

const flattened = arrays.reduce((acc, curr) => {
  return acc.concat(curr);
}, []);

console.log(flattened); 