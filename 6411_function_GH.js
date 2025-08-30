function GH(A, B) {
  return A.flatMap((Q, Z) => Z ? [B(Z), Q] : [Q]);
}