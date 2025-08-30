(A, B, Q, Z) => {
  LD0(A, B, "write to private field");
  B.set(A, Q);
  return Q;
}