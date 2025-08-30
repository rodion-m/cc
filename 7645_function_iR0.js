function iR0(A, B) {
  if (B !== undefined) {
    return A.slice(0, B);
  } else {
    return A;
  }
}