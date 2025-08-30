function LuB(A) {
  if (A.source === "built-in") {
    return "Built-in";
  }
  let B = NuB(A.source);
  return jS(B, `${A.agentType}.md`);
}