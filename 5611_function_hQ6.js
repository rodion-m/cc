function hQ6(A, B) {
  let Q = A.indexOf(B);
  if (Q !== -1) {
    return [A.substring(0, Q), B, A.substring(Q + B.length)];
  }
  return [A, "", ""];
}