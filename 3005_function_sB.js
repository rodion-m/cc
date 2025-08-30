function _sB(A, B, Q, Z) {
  var G = !Q;
  Q ||= {};
  var Y = -1;
  var I = B.length;
  while (++Y < I) {
    var W = B[Y];
    var J = Z ? Z(Q[W], A[W], W, Q, A) : undefined;
    if (J === undefined) {
      J = A[W];
    }
    if (G) {
      qj(Q, W, J);
    } else {
      Nj(Q, W, J);
    }
  }
  return Q;
}