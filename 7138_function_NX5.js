function NX5(A) {
  let B = {};
  let Q = A.split(`
`);
  let Z = "";
  let G = [];
  for (let Y of Q) {
    if (Y.startsWith("# ")) {
      if (Z && G.length > 0) {
        let I = G.join(`
`).trim();
        B[Z] = f3(I);
      }
      Z = Y;
      G = [];
    } else {
      G.push(Y);
    }
  }
  if (Z && G.length > 0) {
    let Y = G.join(`
`).trim();
    B[Z] = f3(Y);
  }
  return B;
}