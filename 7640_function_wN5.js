function wN5(A) {
  if (A.isMeta) {
    return 0;
  }
  let B = qN5(A).toLowerCase().replaceAll("i think", "").replaceAll("we think", "");
  let Q = NN5(B);
  if (Q > 0) {
    J1("tengu_thinking", {
      provider: $N(),
      tokenCount: Q
    });
  }
  return Q;
}