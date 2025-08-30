function aL6(A, B, Q) {
  let Z = A.match(Q.other.indentCodeCompensation);
  if (Z === null) {
    return B;
  }
  let G = Z[1];
  return B.split(`
`).map(Y => {
    let I = Y.match(Q.other.beginningSpace);
    if (I === null) {
      return Y;
    }
    let [W] = I;
    if (W.length >= G.length) {
      return Y.slice(G.length);
    }
    return Y;
  }).join(`
`);
}