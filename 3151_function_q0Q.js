function q0Q(A, B) {
  var Q = {};
  B = bq(B, 3);
  oJ1(A, function (Z, G, Y) {
    qj(Q, G, B(Z, G, Y));
  });
  return Q;
}