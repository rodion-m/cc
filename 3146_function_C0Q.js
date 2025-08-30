function C0Q(A, B) {
  var Q = [];
  tJ1(A, function (Z, G, Y) {
    if (B(Z, G, Y)) {
      Q.push(Z);
    }
  });
  return Q;
}