function OC0(A) {
  let B = {};
  let Q = process.env.CLAUDE_CODE_EXTRA_BODY;
  let Z = {};
  if (Q) {
    try {
      let Y = S3(Q);
      if (Y && typeof Y === "object" && !Array.isArray(Y)) {
        Z = Y;
      } else {
        zA(`CLAUDE_CODE_EXTRA_BODY env var must be a JSON object, but was given ${Q}`);
      }
    } catch (Y) {
      zA(`Error parsing CLAUDE_CODE_EXTRA_BODY: ${Y instanceof Error ? Y.message : String(Y)}`);
    }
  }
  let G = {
    ...B,
    ...Z
  };
  if (A && A.length > 0) {
    if (G.anthropic_beta && Array.isArray(G.anthropic_beta)) {
      let Y = G.anthropic_beta;
      let I = A.filter(W => !Y.includes(W));
      G.anthropic_beta = [...Y, ...I];
    } else {
      G.anthropic_beta = A;
    }
  }
  return G;
}