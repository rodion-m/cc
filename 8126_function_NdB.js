function NdB(A, B) {
  let Q = A.match(B);
  if (Q) {
    return Q[1];
  } else {
    return null;
  }
}