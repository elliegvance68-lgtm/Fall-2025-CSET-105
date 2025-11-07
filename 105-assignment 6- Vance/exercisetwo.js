class Matrix2x2 {
  constructor(values) {
    if (!Array.isArray(values) || values.length !== 4) {
      throw new Error("Matrix2x2 must be initialized with an array of 4 values.");
    }
    this.values = values;
  }

  get(x, y) {
    const index = x * 2 + y;
    return this.values[index];
  }
}

const m = new Matrix2x2([1, 2, 3, 4]);
console.log(m.get(0, 0)); 
console.log(m.get(0, 1)); 
console.log(m.get(1, 0)); 
console.log(m.get(1, 1));
