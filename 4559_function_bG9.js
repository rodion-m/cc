function bG9(A, B) {
  if (!A.ignorePatterns || A.ignorePatterns.length < 1) {
    return [];
  }
  let Q = new Set();
  for (let G of B) {
    if (G.ruleBehavior === "deny" && G.source === "localSettings" && G.ruleValue.toolName === cZ && G.ruleValue.ruleContent !== undefined) {
      Q.add(G.ruleValue.ruleContent);
    }
  }
  let Z = new Set();
  for (let G of A.ignorePatterns) {
    if (!Q.has(G)) {
      Z.add(G);
    }
  }
  return Array.from(Z).map(G => ({
    toolName: cZ,
    ruleContent: G
  }));
}