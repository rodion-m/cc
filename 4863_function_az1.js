function az1(A) {
  let B = SVA(A, "read", "deny");
  let Q = new Map();
  for (let [G, Y] of B.entries()) {
    Q.set(G, Array.from(Y.keys()));
  }
  let Z = D9().ignorePatterns;
  if (Z && Z.length > 0) {
    for (let G of Z) {
      let {
        relativePattern: Y,
        root: I
      } = PVA(G, "projectSettings");
      let W = Q.get(I);
      if (W === undefined) {
        W = [Y];
        Q.set(I, W);
      } else {
        W.push(Y);
      }
    }
  }
  return Q;
}