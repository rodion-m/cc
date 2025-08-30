(A, B) => () => {
  if (A) {
    B = A(A = 0);
  }
  return B;
}