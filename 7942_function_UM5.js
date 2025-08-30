function UM5(A) {
  if (!A) {
    return "";
  }
  let B = Fh(A);
  if (B.length === 0) {
    return "";
  }
  return `
You can use the following tools without requiring user approval: ${B.map(Z => r6(Z.ruleValue)).join(", ")}
`;
}