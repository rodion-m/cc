function dj6(A) {
  let B = A;
  let Q = [];
  for (let [Z, G] of Object.entries(mj6)) {
    let Y = B;
    B = B.replaceAll(Z, G);
    if (Y !== B) {
      Q.push({
        from: Z,
        to: G
      });
    }
  }
  return {
    result: B,
    appliedReplacements: Q
  };
}