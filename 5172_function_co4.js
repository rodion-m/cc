A => {
  let B = new Set();
  do {
    for (let Q of Reflect.ownKeys(A)) {
      B.add([A, Q]);
    }
  } while ((A = Reflect.getPrototypeOf(A)) && A !== Object.prototype);
  return B;
}