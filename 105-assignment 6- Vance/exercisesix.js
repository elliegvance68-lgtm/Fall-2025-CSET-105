class Point {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }

  toString() {
    return `(${this.x}, ${this.y})`;
  }
}

class Line {
  constructor(start, end) {
    this.start = start;
    this.end = end;     
  }

  length() {
    const dx = this.end.x - this.start.x;
    const dy = this.end.y - this.start.y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  toString() {
    return `Line from ${this.start.toString()} to ${this.end.toString()}`;
  }
}

const p1 = new Point(0, 0);
const p2 = new Point(3, 4);
const p3 = new Point(5, 1);
const p4 = new Point(2, 7);

const line2 = new Line(p3, p4);

console.log("Line 1:");
console.log(line1.toString());
console.log("Length:", line1.length());
console.log("");

console.log("Line 2:");
console.log(line2.toString());
console.log("Length:", line2.length());
