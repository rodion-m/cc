function SVA(A, B, Q) {
  let Z = (() => {
    switch (B) {
      case "edit":
        return SJ;
      case "read":
        return cZ;
    }
  })();
  let G = ir1(A, Z, Q);
  let Y = new Map();
  for (let [I, W] of G.entries()) {
    let {
      relativePattern: J,
      root: X
    } = PVA(I, W.source);
    let F = Y.get(X);
    if (F === undefined) {
      F = new Map();
      Y.set(X, F);
    }
    F.set(J, W);
  }
  return Y;
}