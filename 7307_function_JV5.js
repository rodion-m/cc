async function JV5(A, B) {
  let Q = A.filter(Z => !Z.isMcp);
  if (Q.length < 1) {
    return 0;
  }
  return await GSB(Q, B);
}