function CR1(A, B) {
  let Q = [...A];
  for (let Z of B) {
    if (Z.code === wZ.reset.open) {
      Q = [];
    } else if (zR1.has(Z.code)) {
      Q = Q.filter(G => G.endCode !== Z.code);
    } else {
      Q = Q.filter(G => G.endCode !== Z.endCode);
      Q.push(Z);
    }
  }
  return Q;
}