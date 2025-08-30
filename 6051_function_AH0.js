function AH0(A, B, Q, Z, G) {
  for (let Y = 0, I = G.length; Y < I; Y++) {
    let W = t1.getValue(Q, "i32");
    Q += ZQ;
    let J = NZ(B, Q);
    Q += AH;
    G[Y] = {
      patternIndex: Z,
      name: A.captureNames[W],
      node: J
    };
  }
  return Q;
}