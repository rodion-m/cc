(A, B, Q) => {
  A = String(A);
  if (Q === undefined || Q > A.length) {
    Q = A.length;
  }
  Q -= B.length;
  let Z = A.indexOf(B, Q);
  return Z !== -1 && Z === Q;
}