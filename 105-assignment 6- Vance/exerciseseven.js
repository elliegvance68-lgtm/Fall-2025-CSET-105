class Point {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }

  toString() {
    return `(${this.x}, ${this.y})`;
  }
}

class Triangle {
  constructor(p1, p2, p3) {
    this.p1 = p1;
    this.p2 = p2;
    this.p3 = p3;
  }

  distance(a, b) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  isValid() {
    const a = this.distance(this.p1, this.p2);
    const b = this.distance(this.p2, this.p3);
    const c = this.distance(this.p3, this.p1);
    return (a + b > c) && (b + c > a) && (c + a > b);
  }

  perimeter() {
    if (!this.isValid()) return NaN;
    const a = this.distance(this.p1, this.p2);
    const b = this.distance(this.p2, this.p3);
    const c = this.distance(this.p3, this.p1);
    return a + b + c;
  }

  area() {
    if (!this.isValid()) return NaN;

    const { p1, p2, p3 } = this;
    const areaValue = Math.abs(
      (p1.x * (p2.y - p3.y) +
       p2.x * (p3.y - p1.y) +
       p3.x * (p1.y - p2.y)) / 2
    );

    return areaValue;
  }

  toString() {
    return `Triangle with points ${this.p1.toString()}, ${this.p2.toString()}, and ${this.p3.toString()}`;
  }
}

const triangle1 = new Triangle(
  new Point(0, 0),
  new Point(4, 0),
  new Point(0, 3)
);

const triangle2 = new Triangle(
  new Point(0, 0),
  new Point(2, 0),
  new Point(4, 0)
);

console.log("Triangle 1:");
console.log(triangle1.toString());
console.log("Valid:", triangle1.isValid());
console.log("Perimeter:", triangle1.perimeter());
console.log("Area:", triangle1.area());
console.log("");

console.log("Triangle 2:");
console.log(triangle2.toString());
console.log("Valid:", triangle2.isValid());
console.log("Perimeter:", triangle2.perimeter());
console.log("Area:", triangle2.area());
