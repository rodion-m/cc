function _q6(A, B) {
  let Q = A.split(`
`);
  let Z = [];
  for (let Y of Q) {
    if (Y.length <= B) {
      Z.push(Y.trimEnd());
    } else {
      for (let I = 0; I < Y.length; I += B) {
        Z.push(Y.slice(I, I + B).trimEnd());
      }
    }
  }
  let G = Z.length - gK0;
  if (G === 1) {
    return {
      aboveTheFold: Z.slice(0, gK0 + 1).join(`
`).trimEnd(),
      remainingLines: 0
    };
  }
  return {
    aboveTheFold: Z.slice(0, gK0).join(`
`).trimEnd(),
    remainingLines: Math.max(0, G)
  };
}