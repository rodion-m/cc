function C9(A, B, Q = false) {
  let Z = B.seen.get(A);
  if (B.override) {
    let W = B.override?.(A, B, Z, Q);
    if (W !== sXA) {
      return W;
    }
  }
  if (Z && !Q) {
    let W = FY9(Z, B);
    if (W !== undefined) {
      return W;
    }
  }
  let G = {
    def: A,
    path: B.currentPath,
    jsonSchema: undefined
  };
  B.seen.set(A, G);
  let Y = RFA(A, A.typeName, B);
  let I = typeof Y === "function" ? C9(Y(), B) : Y;
  if (I) {
    KY9(A, B, I);
  }
  if (B.postProcess) {
    let W = B.postProcess(I, A, B);
    G.jsonSchema = I;
    return W;
  }
  G.jsonSchema = I;
  return I;
}