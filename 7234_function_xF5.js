function xF5(A, B) {
  let Q = vPB.get(A);
  if (Q === undefined) {
    Q = _F5(B);
    vPB.set(A, Q);
  }
  return Q;
}