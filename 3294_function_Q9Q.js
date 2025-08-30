function Q9Q(A, B) {
  let Q = 0;
  let Z = 1000 / B;
  let G;
  let Y;
  let I = (X, F = Date.now()) => {
    Q = F;
    G = null;
    if (Y) {
      clearTimeout(Y);
      Y = null;
    }
    A.apply(null, X);
  };
  return [(...X) => {
    let F = Date.now();
    let V = F - Q;
    if (V >= Z) {
      I(X, F);
    } else {
      G = X;
      if (!Y) {
        Y = setTimeout(() => {
          Y = null;
          I(G);
        }, Z - V);
      }
    }
  }, () => G && I(G)];
}