function Bf6() {
  let A = {};
  let B = V9B();
  if (B) {
    for (let [Z, G] of Object.entries(B)) {
      A[Z] = G.map(Y => ({
        matcher: Y.matcher,
        hooks: Y.hooks
      }));
    }
  }
  let Q = M_1();
  if (Q) {
    for (let [Z, G] of Object.entries(Q)) {
      if (!A[Z]) {
        A[Z] = [];
      }
      for (let Y of G) {
        A[Z].push({
          matcher: Y.matcher,
          hooks: Y.hooks
        });
      }
    }
  }
  return A;
}