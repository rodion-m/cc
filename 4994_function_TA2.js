function TA2(A) {
  let B = n40();
  if (!B) {
    return A;
  }
  let Q = new globalThis.Headers(A);
  Object.entries(B).forEach(([Z, G]) => {
    if (G !== undefined) {
      Q.set(Z, G);
    }
  });
  return Q;
}