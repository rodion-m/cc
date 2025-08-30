function MuB(A) {
  if (A.source === "built-in") {
    return "Built-in";
  }
  if (A.source === "plugin") {
    return `Plugin: ${A.plugin || "Unknown"}`;
  }
  let B = NuB(A.source);
  let Q = A.filename || A.agentType;
  return jS(B, `${Q}.md`);
}