(A, B) => {
  if (typeof B !== "number" || !Number.isInteger(B)) {
    throw new LQ(`${A} must be an integer`);
  }
  if (B < 0) {
    throw new LQ(`${A} must be a positive integer`);
  }
  return B;
}