async function tN0(A, B) {
  let Q = A.filter(I => I.isMcp);
  let Z = [];
  let G = await Promise.all(Q.map(I => GSB([I], B)));
  let Y = G.reduce((I, W) => I + (W || 0), 0);
  for (let [I, W] of Q.entries()) {
    Z.push({
      name: W.name,
      serverName: W.name.split("__")[1] || "unknown",
      tokens: G[I]
    });
  }
  return {
    mcpToolTokens: Y,
    mcpToolDetails: Z
  };
}