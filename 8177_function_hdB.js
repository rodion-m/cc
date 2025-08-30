function hdB(A, B, {
  auto: Q = true
} = {}) {
  let Z = G => {
    let Y = Object.keys(G);
    let I = CR5(G);
    if (!I && Y.length > 1 && !xT0(G)) {
      return Z(MdB(G));
    }
    if (UR5(G)) {
      let J = I ? G[_T0.PATH] : Y[0];
      let X = I ? G[_T0.PATTERN] : G[J];
      if (!UO(X)) {
        throw new Error(rO5(J));
      }
      let F = {
        keyId: ST0(J),
        pattern: X
      };
      if (Q) {
        F.searcher = kT0(X, B);
      }
      return F;
    }
    let W = {
      children: [],
      operator: Y[0]
    };
    Y.forEach(J => {
      let X = G[J];
      if (vS(X)) {
        X.forEach(F => {
          W.children.push(Z(F));
        });
      }
    });
    return W;
  };
  if (!xT0(A)) {
    A = MdB(A);
  }
  return Z(A);
}