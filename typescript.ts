interface Lengthwise {
  length: number;
}

function logLength<T extends Lengthwise>(item: T): void {
  console.log(item.length);
}

logLength([1, 2, 3]); // Works: array has length
logLength("Hello");   // Works: string has length
// logLength(42);     // Error: number doesn't have length
logLength({ length: 10, value: "Test" }); // Works: object has length