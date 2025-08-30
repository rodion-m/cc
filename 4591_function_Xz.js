function Xz(A) {
  let B = A.match(/^([^(]+)\(([^)]+)\)$/);
  if (!B) {
    return {
      toolName: A
    };
  }
  let Q = B[1];
  let Z = B[2];
  if (!Q || !Z) {
    return {
      toolName: A
    };
  }
  return {
    toolName: Q,
    ruleContent: Z
  };
}