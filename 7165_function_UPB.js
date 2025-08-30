function UPB(A, B) {
  let Q = [];
  if (!j$(A, B)) {
    return Q;
  }
  let Z = new Set();
  let G = KQ();
  let Y = fN0(SX5(A));
  let I = [];
  let W = Y;
  while (W !== G && W !== HPB(W).root) {
    if (W.startsWith(G)) {
      I.push(W);
    }
    W = fN0(W);
  }
  for (let J of I.reverse()) {
    let X = Fb1(J, "CLAUDE.md");
    Q.push(...Qd(X, "Project", Z, false));
  }
  return Q;
}