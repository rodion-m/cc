function mQB(A) {
  if (A.status !== 400 || !A.message) {
    return;
  }
  if (!A.message.includes("input length and `max_tokens` exceed context limit")) {
    return;
  }
  let B = /input length and `max_tokens` exceed context limit: (\d+) \+ (\d+) > (\d+)/;
  let Q = A.message.match(B);
  if (!Q || Q.length !== 4) {
    return;
  }
  if (!Q[1] || !Q[2] || !Q[3]) {
    w1(new Error("Unable to parse max_tokens from max_tokens exceed context limit error message"));
    return;
  }
  let Z = parseInt(Q[1], 10);
  let G = parseInt(Q[2], 10);
  let Y = parseInt(Q[3], 10);
  if (isNaN(Z) || isNaN(G) || isNaN(Y)) {
    return;
  }
  return {
    inputTokens: Z,
    maxTokens: G,
    contextLimit: Y
  };
}