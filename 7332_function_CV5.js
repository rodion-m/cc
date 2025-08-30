async function CV5(A) {
  if (!A) {
    return null;
  }
  let B = bY1(A);
  if (B <= Xd) {
    return null;
  }
  let Q = A.activeAgents.filter(G => G.source !== "built-in").map(G => {
    let Y = `${G.agentType}: ${G.whenToUse}`;
    return {
      name: G.agentType,
      tokens: f3(Y)
    };
  }).sort((G, Y) => Y.tokens - G.tokens);
  let Z = Q.slice(0, 5).map(G => `${G.name}: ~${G.tokens.toLocaleString()} tokens`);
  if (Q.length > 5) {
    Z.push(`(${Q.length - 5} more custom agents)`);
  }
  return {
    type: "agent_descriptions",
    severity: "warning",
    message: `Large agent descriptions (~${B.toLocaleString()} tokens > ${Xd.toLocaleString()})`,
    details: Z,
    currentValue: B,
    threshold: Xd
  };
}