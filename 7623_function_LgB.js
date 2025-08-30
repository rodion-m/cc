function LgB(A, B, Q) {
  let Z = v01.reduce((G, Y, I) => {
    G[Y] = I;
    return G;
  }, {});
  return [...A].sort((G, Y) => {
    let I = B[Q]?.[G] || [];
    let W = B[Q]?.[Y] || [];
    let J = Array.from(new Set(I.map(H => H.source)));
    let X = Array.from(new Set(W.map(H => H.source)));
    let F = H => H === "pluginHook" ? 999 : Z[H];
    let V = Math.min(...J.map(F));
    let K = Math.min(...X.map(F));
    if (V !== K) {
      return V - K;
    }
    return G.localeCompare(Y);
  });
}