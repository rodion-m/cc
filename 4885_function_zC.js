function zC(A, B = AD1()) {
  let Q = D9();
  if (!Q.ignorePatterns || Q.ignorePatterns.length === 0) {
    return false;
  }
  let Z = J91(A) ? A : X91(B, A);
  let G = jVA(B, Z);
  if (!G) {
    return false;
  }
  let Y = Q.ignorePatterns.length > 0 ? yVA.default().add(Q.ignorePatterns) : null;
  if (!Y) {
    return false;
  }
  return Y.ignores(G);
}