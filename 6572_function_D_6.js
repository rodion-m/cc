function D_6(A) {
  let B = [];
  let Q = "";
  let Z = 0;
  while (Z < A.length) {
    let G = A.indexOf("\r", Z);
    let Y = A.indexOf(`
`, Z);
    let I = -1;
    if (G !== -1 && Y !== -1) {
      I = Math.min(G, Y);
    } else if (G !== -1) {
      I = G;
    } else if (Y !== -1) {
      I = Y;
    }
    if (I === -1) {
      Q = A.slice(Z);
      break;
    } else {
      let W = A.slice(Z, I);
      B.push(W);
      Z = I + 1;
      if (A[Z - 1] === "\r" && A[Z] === `
`) {
        Z++;
      }
    }
  }
  return [B, Q];
}