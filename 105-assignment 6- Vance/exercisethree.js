class Matrix2x2 {
  constructor(values) {
    if (!Array.isArray(values) || values.length !== 4) {
      throw new Error("Matrix2x2 must be created with an array of 4 numbers.");
    }
    this.values = values;
  }

  get(x, y) {
    const index = x * 2 + y;
    return this.values[index];
  }

  toString() {
    return `${this.get(0, 0)} ${this.get(0, 1)}\n${this.get(1, 0)} ${this.get(1, 1)}`;
  }
}

class MatrixManager {
  constructor() {
    this.matrices = [];
  }

  addMatrix(matrix) {
    if (!(matrix instanceof Matrix2x2)) {
      throw new Error("Only Matrix2x2 objects can be added.");
    }
    this.matrices.push(matrix);
  }

  updateMatrix(index, newMatrix) {
    if (!(newMatrix instanceof Matrix2x2)) {
      throw new Error("Only Matrix2x2 objects can replace an existing one.");
    }
    if (index < 0 || index >= this.matrices.length) {
      throw new Error("Invalid index.");
    }
    this.matrices[index] = newMatrix;
  }

  removeMatrix(index) {
    if (index < 0 || index >= this.matrices.length) {
      throw new Error("Invalid index.");
    }
    this.matrices.splice(index, 1);
  }

  printAll() {
    if (this.matrices.length === 0) {
      console.log("No matrices available.");
      return;
    }

    this.matrices.forEach((matrix, i) => {
      console.log(`Matrix ${i}:\n${matrix.toString()}\n`);
    });
  }
}

const manager = new MatrixManager();

const m1 = new Matrix2x2([1, 2, 3, 4]);
const m2 = new Matrix2x2([5, 6, 7, 8]);
const m3 = new Matrix2x2([9, 10, 11, 12]);

manager.addMatrix(m1);
manager.addMatrix(m2);
manager.addMatrix(m3);

console.log("All matrices after adding:");
manager.printAll();

manager.updateMatrix(1, new Matrix2x2([0, 0, 0, 0]));
console.log("After updating matrix at index 1:");
manager.printAll();

manager.removeMatrix(0);
console.log("After removing matrix at index 0:");
manager.printAll();
