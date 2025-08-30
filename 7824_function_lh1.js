function lh1(A) {
  if (A.source === "built-in") {
    return "Built-in";
  }
  if (A.source === "plugin") {
    throw new Error("Cannot get file path for plugin agents");
  }
  let B = ch1(A.source);
  let Q = A.filename || A.agentType;
  return jS(B, `${Q}.md`);
}