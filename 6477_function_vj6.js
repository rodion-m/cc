function vj6() {
  let A = It0();
  if (Object.keys(A).length === 0) {
    return "Usage:                 0 input, 0 output, 0 cache read, 0 cache write";
  }
  let B = {};
  for (let [Z, G] of Object.entries(A)) {
    let Y = o$(Z);
    if (!B[Y]) {
      B[Y] = {
        inputTokens: 0,
        outputTokens: 0,
        cacheReadInputTokens: 0,
        cacheCreationInputTokens: 0,
        webSearchRequests: 0
      };
    }
    let I = B[Y];
    I.inputTokens += G.inputTokens;
    I.outputTokens += G.outputTokens;
    I.cacheReadInputTokens += G.cacheReadInputTokens;
    I.cacheCreationInputTokens += G.cacheCreationInputTokens;
    I.webSearchRequests += G.webSearchRequests;
  }
  let Q = "Usage by model:";
  for (let [Z, G] of Object.entries(B)) {
    let Y = `  ${lZ(G.inputTokens)} input, ${lZ(G.outputTokens)} output, ${lZ(G.cacheReadInputTokens)} cache read, ${lZ(G.cacheCreationInputTokens)} cache write${G.webSearchRequests > 0 ? `, ${lZ(G.webSearchRequests)} web search` : ""}`;
    Q += `
${`${Z}:`.padStart(21)}${Y}`;
  }
  return Q;
}