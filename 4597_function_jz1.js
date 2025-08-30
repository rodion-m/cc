function jz1(A) {
  return lr1.flatMap(B => (A.alwaysAskRules[B] || []).map(Q => ({
    source: B,
    ruleBehavior: "ask",
    ruleValue: Xz(Q)
  })));
}