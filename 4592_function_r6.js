function r6(A) {
  if (A.ruleContent) {
    return `${A.toolName}(${A.ruleContent})`;
  } else {
    return A.toolName;
  }
}