function c1B(A, B, Q, Z, G) {
  var Y = [];
  var I;
  while (B) {
    Y.push(B);
    I = B.previousComponent;
    delete B.previousComponent;
    B = I;
  }
  Y.reverse();
  var W = 0;
  var J = Y.length;
  var X = 0;
  var F = 0;
  for (; W < J; W++) {
    var V = Y[W];
    if (!V.removed) {
      if (!V.added && G) {
        var K = Q.slice(X, X + V.count);
        K = K.map(function (H, z) {
          var D = Z[F + z];
          if (D.length > H.length) {
            return D;
          } else {
            return H;
          }
        });
        V.value = A.join(K);
      } else {
        V.value = A.join(Q.slice(X, X + V.count));
      }
      X += V.count;
      if (!V.added) {
        F += V.count;
      }
    } else {
      V.value = A.join(Z.slice(F, F + V.count));
      F += V.count;
    }
  }
  return Y;
}