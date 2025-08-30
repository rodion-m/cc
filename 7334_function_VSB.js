async function VSB(A, B, Q) {
  let [Z, G, Y] = await Promise.all([DV5(), CV5(B), UV5(A, Q)]);
  return {
    claudeMdWarning: Z,
    agentWarning: G,
    mcpWarning: Y
  };
}