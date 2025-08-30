function $R5(A, B) {
  let Q = A.matches;
  B.matches = [];
  if (!ED(Q)) {
    return;
  }
  Q.forEach(Z => {
    if (!ED(Z.indices) || !Z.indices.length) {
      return;
    }
    let {
      indices: G,
      value: Y
    } = Z;
    let I = {
      indices: G,
      value: Y
    };
    if (Z.key) {
      I.key = Z.key.src;
    }
    if (Z.idx > -1) {
      I.refIndex = Z.idx;
    }
    B.matches.push(I);
  });
}