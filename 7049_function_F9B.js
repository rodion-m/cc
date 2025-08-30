function F9B() {
  if (dx === null) {
    return null;
  }
  let A = g2() || {};
  let B = hC0(A.hooks);
  let Q = JSON.stringify(dx);
  let Z = JSON.stringify(B);
  if (Q === Z) {
    return null;
  }
  let G = [];
  let Y = new Set(Object.keys(dx || {}));
  let I = new Set(Object.keys(B || {}));
  for (let W of I) {
    if (!Y.has(W)) {
      G.push(`Added hooks for event: ${W}`);
    }
  }
  for (let W of Y) {
    if (!I.has(W)) {
      G.push(`Removed all hooks for event: ${W}`);
    }
  }
  for (let W of Y) {
    if (I.has(W)) {
      let J = dx?.[W] || [];
      let X = B?.[W] || [];
      if (JSON.stringify(J) !== JSON.stringify(X)) {
        let F = [];
        let V = new Map(J.map(H => [H.matcher || "", H]));
        let K = new Map(X.map(H => [H.matcher || "", H]));
        for (let [H] of K) {
          if (!V.has(H)) {
            F.push(`  - Added matcher: ${H || "(no matcher)"}`);
          }
        }
        for (let [H] of V) {
          if (!K.has(H)) {
            F.push(`  - Removed matcher: ${H || "(no matcher)"}`);
          }
        }
        for (let [H, z] of K) {
          if (V.has(H)) {
            let D = V.get(H);
            if (JSON.stringify(D.hooks) !== JSON.stringify(z.hooks)) {
              F.push(`  - Modified hooks for matcher: ${H || "(no matcher)"}`);
            }
          }
        }
        if (F.length > 0) {
          G.push(`Modified hooks for event: ${W}`);
          G.push(...F);
        } else {
          G.push(`Modified hooks for event: ${W}`);
        }
      }
    }
  }
  if (G.length > 0) {
    return G.join(`
`);
  } else {
    return "Hooks configuration has been modified";
  }
}