A => {
  let B = X8A.get(A);
  if (B) {
    return B;
  }
  let Q = A.normalize("NFKD");
  X8A.set(A, Q);
  return Q;
}