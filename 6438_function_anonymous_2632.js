function (A, B) {
  if (B.stripTrailingCr) {
    A = A.replace(/\r\n/g, `
`);
  }
  var Q = [];
  var Z = A.split(/(\n|\r\n)/);
  if (!Z[Z.length - 1]) {
    Z.pop();
  }
  for (var G = 0; G < Z.length; G++) {
    var Y = Z[G];
    if (G % 2 && !B.newlineIsToken) {
      Q[Q.length - 1] += Y;
    } else {
      Q.push(Y);
    }
  }
  return Q;
}