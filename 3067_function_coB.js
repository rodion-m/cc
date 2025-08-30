function coB(A, B, Q) {
  var Z = A.length;
  Q = Q === undefined ? Z : Q;
  if (!B && Q >= Z) {
    return A;
  } else {
    return TJ1(A, B, Q);
  }
}