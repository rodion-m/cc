(A, B) => {
  let Q = Uu.get(A);
  if (!Q) {
    Q = B();
    Uu.set(A, Q);
  }
  return Q;
}