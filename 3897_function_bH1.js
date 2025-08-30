A => {
  let B = F8A.get(A);
  if (B) {
    return B;
  }
  let Q = qQ1(A.toLowerCase());
  F8A.set(A, Q);
  return Q;
}