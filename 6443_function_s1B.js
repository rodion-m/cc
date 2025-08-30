function s1B(A, B) {
  var Q = Object.keys(A);
  if (Object.getOwnPropertySymbols) {
    var Z = Object.getOwnPropertySymbols(A);
    if (B) {
      Z = Z.filter(function (G) {
        return Object.getOwnPropertyDescriptor(A, G).enumerable;
      });
    }
    Q.push.apply(Q, Z);
  }
  return Q;
}