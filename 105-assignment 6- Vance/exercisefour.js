class Matrix2x2 {
  constructor(values) {
    if (!Array.isArray(values) || values.length !== 4) {
      throw new Error("Matrix2x2 must be created with an array of 4 numbers.");
    }
    this.values = values.map(Number);
  }

  get(x, y) {
    const index = x * 2 + y;
    return this.values[index];
  }

  toString() {
    return `${this.get(0, 0)} ${this.get(0, 1)}\n${this.get(1, 0)} ${this.get(1, 1)}`;
  }

  multiplyScalar(scalar) {
    return new Matrix2x2(this.values.map(v => v * scalar));
  }

  add(other) {
    return new Matrix2x2(this.values.map((v, i) => v + other.values[i]));
  }

  subtract(other) {
    return new Matrix2x2(this.values.map((v, i) => v - other.values[i]));
  }

  determinant() {
    return this.get(0, 0) * this.get(1, 1) - this.get(0, 1) * this.get(1, 0);
  }

  inverse() {
    const det = this.determinant();
    if (det === 0) throw new Error("Matrix is not invertible (determinant is 0).");

    const [a, b, c, d] = this.values;
    const invValues = [
      d / det, -b / det,
      -c / det, a / det
    ];
    return new Matrix2x2(invValues);
  }

  multiply(other) {
    const a = this.get(0, 0) * other.get(0, 0) + this.get(0, 1) * other.get(1, 0);
    const b = this.get(0, 0) * other.get(0, 1) + this.get(0, 1) * other.get(1, 1);
    const c = this.get(1, 0) * other.get(0, 0) + this.get(1, 1) * other.get(1, 0);
    const d = this.get(1, 0) * other.get(0, 1) + this.get(1, 1) * other.get(1, 1);

    return new Matrix2x2([a, b, c, d]);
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

  getMatrix(index) {
    if (index < 0 || index >= this.matrices.length) {
      throw new Error("Invalid index.");
    }
    return this.matrices[index];
  }

  printAll() {
    if (this.matrices.length === 0) {
      console.log("No matrices to show.");
      return;
    }

    this.matrices.forEach((m, i) => {
      console.log(`Matrix ${i}:\n${m.toString()}\n`);
    });
  }
}

const manager = new MatrixManager();

manager.addMatrix(new Matrix2x2([1, 2, 3, 4]));
manager.addMatrix(new Matrix2x2([5, 6, 7, 8]));
manager.addMatrix(new Matrix2x2([2, 0, 1, 2]));

console.log("Stored matrices:");
manager.printAll();

const A = manager.getMatrix(0);
const B = manager.getMatrix(1);

console.log("A + B:\n" + A.add(B).toString());
console.log("A - B:\n" + A.subtract(B).toString());
console.log("A * 2 (scalar):\n" + A.multiplyScalar(2).toString());
console.log("A × B (matrix multiplication):\n" + A.multiply(B).toString());
console.log("det(A):", A.determinant());
console.log("inv(B):\n" + B.inverse().toString());
