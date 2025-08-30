function qR5(A, B, {
  includeMatches: Q = i9.includeMatches,
  includeScore: Z = i9.includeScore
} = {}) {
  let G = [];
  if (Q) {
    G.push($R5);
  }
  if (Z) {
    G.push(wR5);
  }
  return A.map(Y => {
    let {
      idx: I
    } = Y;
    let W = {
      item: B[I],
      refIndex: I
    };
    if (G.length) {
      G.forEach(J => {
        J(Y, W);
      });
    }
    return W;
  });
}