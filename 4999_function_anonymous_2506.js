A => {
  let B = [];
  let Q = A.includes("haiku");
  if (!Q) {
    B.push(jA2);
  }
  if (o2()) {
    B.push(oi);
  }
  if (A.includes("[1m]")) {
    B.push(_A2);
  }
  if (!I9(process.env.DISABLE_INTERLEAVED_THINKING) && DX4(A)) {
    B.push(yA2);
  }
  if (dZ() === "firstParty" && !I9(process.env.CLAUDE_CODE_DISABLE_FINE_GRAINED_TOOL_STREAMING)) {
    B.push(kA2);
  }
  I9(process.env.USE_API_CONTEXT_MANAGEMENT);
  if (process.env.ANTHROPIC_BETAS && !Q) {
    B.push(...process.env.ANTHROPIC_BETAS.split(",").map(G => G.trim()).filter(Boolean));
  }
  return B;
}