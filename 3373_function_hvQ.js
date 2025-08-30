(A, B) => {
  let Q = Object.getPrototypeOf(B);
  if (Q === Object.getPrototypeOf(A)) {
    return;
  }
  Object.setPrototypeOf(A, Q);
}