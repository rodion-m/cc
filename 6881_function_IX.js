function IX(A) {
  let B = A.length - 1;
  while (B >= 0) {
    let Q = A[B];
    let Z = Q ? UQB(Q) : undefined;
    if (Z) {
      return EQB(Z);
    }
    B--;
  }
  return 0;
}