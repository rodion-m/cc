A => {
  if (!A) {
    return null;
  }
  if (ac(A)) {
    return A;
  }
  let B = A.length;
  if (!ay0(B)) {
    return null;
  }
  let Q = new Array(B);
  while (B-- > 0) {
    Q[B] = A[B];
  }
  return Q;
}