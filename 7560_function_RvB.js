function RvB(A, B, Q = false) {
  let Z = [];
  if (A.trim()) {
    Z.push(A.trim());
  }
  if (B.trim()) {
    if (Q) {
      Z.push(`[stderr: ${B.trim()}]`);
    } else {
      Z.push(`[stderr]
${B.trim()}`);
    }
  }
  return Z.join(Q ? " " : `
`);
}