(A, B, Q, Z) => {
  B.contents = Q(A, B, Z);
  B.length = Z;
}