function wsB(A, B, Q, Z) {
  var G = A.length;
  var Y = Q + (Z ? 1 : -1);
  while (Z ? Y-- : ++Y < G) {
    if (B(A[Y], Y, A)) {
      return Y;
    }
  }
  return -1;
}