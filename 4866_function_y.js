function _y(A, B, Q, Z) {
  let G = P7(A);
  let Y = SVA(B, Q, Z);
  for (let [I, W] of Y.entries()) {
    let J = TVA.default().add(Array.from(W.keys()));
    let X;
    if (JQ() === "windows") {
      let V = Ui(G ?? BA());
      let K = Ui(I ?? BA());
      X = Dh.relative(K, V);
    } else {
      X = Dh.relative(I ?? BA(), G);
    }
    if (X.startsWith(`..${MN}`)) {
      continue;
    }
    if (!X) {
      continue;
    }
    let F = J.test(X);
    if (F.ignored && F.rule) {
      return W.get(F.rule.pattern) ?? null;
    }
  }
  return null;
}