class Matrix2x2 {
  constructor(values) {
    if (!Array.isArray(values) || values.length !== 4) {
      throw new Error("Matrix2x2 must be initialized with an array of 4 numbers.");
    }
    this.values = values.map(Number); 
  }

  get(i, j) {
    return this.values[i * 2 + j];
  }

  set(i, j, value) {
    this.values[i * 2 + j] = value;
  }

  toString() {
    return `${this.get(0, 0)}  ${this.get(0, 1)}\n${this.get(1, 0)}  ${this.get(1, 1)}`;
  }
}

const m = new Matrix2x2([1, 2, 3, 4]);
console.log(m.toString());


console.log(m.get(1, 0)); 
m.set(0, 1, 5);
console.log(m.toString());

