function $M5(A) {
  let Q = A.filter(G => G.type === "connected").filter(G => G.instructions);
  if (Q.length === 0) {
    return "";
  }
  return `
# MCP Server Instructions

The following MCP servers have provided instructions for how to use their tools and resources:

${Q.map(G => {
    return `## ${G.name}
${G.instructions}`;
  }).join(`

`)}
`;
}