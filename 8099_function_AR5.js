function AR5(A, B) {
  let Q = [];
  let Z = false;
  let G = (Y, I, W) => {
    if (!ED(Y)) {
      return;
    }
    if (!I[W]) {
      Q.push(Y);
    } else {
      let J = I[W];
      let X = Y[J];
      if (!ED(X)) {
        return;
      }
      if (W === I.length - 1 && (UO(X) || OdB(X) || nO5(X))) {
        Q.push(iO5(X));
      } else if (vS(X)) {
        Z = true;
        for (let F = 0, V = X.length; F < V; F += 1) {
          G(X[F], I, W + 1);
        }
      } else if (I.length) {
        G(X, I, W + 1);
      }
    }
  };
  G(A, UO(B) ? B.split(".") : B, 0);
  if (Z) {
    return Q;
  } else {
    return Q[0];
  }
}