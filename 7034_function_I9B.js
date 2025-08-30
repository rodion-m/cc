function I9B(A, B) {
  let Q = BG1(A);
  if (!Q) {
    return [];
  }
  return B.filter(Z => Z.type === "progress" && Z.parentToolUseID === Q);
}