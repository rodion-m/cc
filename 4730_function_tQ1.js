(A, B, Q) => {
  let Z = A[B];
  if (Z instanceof Set) {
    Z.delete(Q);
  } else if (Z === Q) {
    delete A[B];
  }
}