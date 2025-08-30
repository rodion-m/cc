function Fh(A) {
  return lr1.flatMap(B => (A.alwaysAllowRules[B] || []).map(Q => ({
    source: B,
    ruleBehavior: "allow",
    ruleValue: Xz(Q)
  })));
}