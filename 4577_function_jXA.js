function jXA(A, B) {
  let Q = `mcp__${B}__`;
  return A.filter(Z => !Z.name?.startsWith(Q));
}