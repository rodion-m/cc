function N0Q(A, B) {
  var Q;
  var Z = -1;
  var G = A.length;
  while (++Z < G) {
    var Y = B(A[Z]);
    if (Y !== undefined) {
      Q = Q === undefined ? Y : Q + Y;
    }
  }
  return Q;
}