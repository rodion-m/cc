(A, B) => {
  let Q = [cI1, yQ, Zq, MS, AD, m6, KI, kw, ZD, lM, AW, ...(B ? [cI] : []), tI1, dh1, mh1, ...[], ...[], ...[]];
  let Z = gi(A);
  let G = Q.filter(I => {
    return !Z.some(W => W.ruleValue.toolName === I.name && W.ruleValue.ruleContent === undefined);
  });
  let Y = G.map(I => I.isEnabled());
  return G.filter((I, W) => Y[W]);
}