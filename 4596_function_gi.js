function gi(A) {
  return lr1.flatMap(B => (A.alwaysDenyRules[B] || []).map(Q => ({
    source: B,
    ruleBehavior: "deny",
    ruleValue: Xz(Q)
  })));
}