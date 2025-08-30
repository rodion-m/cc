function wX1(A) {
  if (A === false || A == null) {
    return A;
  }
  if (P0.isArray(A)) {
    return A.map(wX1);
  } else {
    return String(A);
  }
}