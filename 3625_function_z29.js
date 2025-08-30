(A, B) => {
  if (A.level <= 0 || !B) {
    if (A[oB1]) {
      return "";
    } else {
      return B;
    }
  }
  let Q = A[ip];
  if (Q === undefined) {
    return B;
  }
  let {
    openAll: Z,
    closeAll: G
  } = Q;
  if (B.includes("")) {
    while (Q !== undefined) {
      B = y6A(B, Q.close, Q.open);
      Q = Q.parent;
    }
  }
  let Y = B.indexOf(`
`);
  if (Y !== -1) {
    B = k6A(B, G, Z, Y);
  }
  return Z + B + G;
}