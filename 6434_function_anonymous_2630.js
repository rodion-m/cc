function (A, B) {
  if (!A || B.oneChangePerToken) {
    return A;
  }
  var Q = null;
  var Z = null;
  var G = null;
  A.forEach(function (Y) {
    if (Y.added) {
      Z = Y;
    } else if (Y.removed) {
      G = Y;
    } else {
      if (Z || G) {
        n1B(Q, G, Z, Y);
      }
      Q = Y;
      Z = null;
      G = null;
    }
  });
  if (Z || G) {
    n1B(Q, G, Z, null);
  }
  return A;
}