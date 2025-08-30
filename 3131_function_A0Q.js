function A0Q(A, B, Q, Z) {
  var G = -1;
  var Y = A == null ? 0 : A.length;
  while (++G < Y) {
    var I = A[G];
    B(Z, I, Q(I), A);
  }
  return Z;
}