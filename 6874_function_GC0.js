function GC0(A) {
  let B = A[0] || "";
  let Q = A.slice(1);
  return [B, Q.join(`
`)].filter(Boolean);
}