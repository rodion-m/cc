function vG9(A, B) {
  if (!A.allowedTools || A.allowedTools.length < 1) {
    return [];
  }
  let Q = new Set();
  for (let G of B) {
    if (G.ruleBehavior === "allow" && G.source === "localSettings") {
      Q.add(r6(G.ruleValue));
    }
  }
  let Z = new Set();
  for (let G of A.allowedTools) {
    if (!Q.has(G)) {
      Z.add(G);
    }
  }
  return Array.from(Z);
}