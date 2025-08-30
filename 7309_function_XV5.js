async function XV5() {
  let B = (await FE()).activeAgents.filter(Y => Y.source !== "built-in");
  let Q = [];
  let Z = 0;
  let G = await Promise.all(B.map(Y => vP([{
    role: "user",
    content: [Y.agentType, Y.whenToUse].join(" ")
  }], [], false)));
  for (let [Y, I] of B.entries()) {
    let W = G[Y] || 0;
    Z += W || 0;
    Q.push({
      agentType: I.agentType,
      source: I.source,
      tokens: W || 0
    });
  }
  return {
    agentTokens: Z,
    agentDetails: Q
  };
}