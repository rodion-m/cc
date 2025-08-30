function wb6(A, B, Q, Z) {
  let {
    stickerCostUSD: G,
    finalCostUSD: Y
  } = fQB(A, B);
  let I = Date.now() - Q;
  let W = Date.now() - Z;
  G0B(Y, W, I, B, A);
  return {
    stickerCostUSD: G,
    costUSD: Y,
    durationMs: I,
    durationMsIncludingRetries: W
  };
}