function LS6(A) {
  let B = A.length;
  if (B <= Zz0) {
    return A.map(Z => `'${Z}'`).join(", ");
  }
  return `${A.slice(0, Zz0).map(Z => `'${Z}'`).join(", ")}, and ${B - Zz0} more`;
}