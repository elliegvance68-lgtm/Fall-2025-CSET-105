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
    return Math.abs(
      (p1.x * (p2.y - p3.y) +
       p2.x * (p3.y - p1.y) +
       p3.x * (p1.y - p2.y)) / 2
    );
  }
}

const t1 = new Triangle(
  new Point(0, 0),
  new Point(4, 0),
  new Point(0, 3)
);

const t2 = new Triangle(
  new Point(0, 0),
  new Point(2, 0),
  new Point(4, 0)
);

console.log("Triangle 1:");
console.log("Valid:", t1.isValid());
console.log("Perimeter:", t1.perimeter());
console.log("Area:", t1.area());
console.log("");

console.log("Triangle 2:");
console.log("Valid:", t2.isValid());
console.log("Perimeter:", t2.perimeter());
console.log("Area:", t2.area());
