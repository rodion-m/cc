function jlB(A) {
  return A.some(B => B.ruleBehavior === "allow" && (B.ruleValue.toolName === I7 || B.ruleValue.toolName.startsWith(I7 + "(")));
}