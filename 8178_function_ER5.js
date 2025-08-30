function ER5(A, {
  ignoreFieldNorm: B = i9.ignoreFieldNorm
}) {
  A.forEach(Q => {
    let Z = 1;
    Q.matches.forEach(({
      key: G,
      norm: Y,
      score: I
    }) => {
      let W = G ? G.weight : null;
      Z *= Math.pow(I === 0 && W ? Number.EPSILON : I, (W || 1) * (B ? 1 : Y));
    });
    Q.score = Z;
  });
}