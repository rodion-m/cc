function av(A, B) {
  if (process.env.MAX_THINKING_TOKENS) {
    let Q = parseInt(process.env.MAX_THINKING_TOKENS, 10);
    if (Q > 0) {
      J1("tengu_thinking", {
        provider: $N(),
        tokenCount: Q
      });
    }
    return Q;
  }
  return Math.max(...A.filter(Q => Q.type === "user" && !Q.isMeta).map(wN5), B ?? 0);
}