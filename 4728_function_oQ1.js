(A, B, Q) => {
  let Z = A[B];
  if (!(Z instanceof Set)) {
    A[B] = Z = new Set([Z]);
  }
  Z.add(Q);
}