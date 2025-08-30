A => {
  let B = new Array(10);
  let Q = (Z, G) => {
    if (JX1(Z)) {
      if (B.indexOf(Z) >= 0) {
        return;
      }
      if (!("toJSON" in Z)) {
        B[G] = Z;
        let Y = ac(Z) ? [] : {};
        Q21(Z, (I, W) => {
          let J = Q(I, G + 1);
          if (!B21(J)) {
            Y[W] = J;
          }
        });
        B[G] = undefined;
        return Y;
      }
    }
    return Z;
  };
  return Q(A, 0);
}