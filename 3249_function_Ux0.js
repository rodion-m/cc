A => {
  let B = {};
  let Q;
  let Z;
  let G;
  if (A) {
    A.split(`
`).forEach(function Y(I) {
      G = I.indexOf(":");
      Q = I.substring(0, G).trim().toLowerCase();
      Z = I.substring(G + 1).trim();
      if (!Q || B[Q] && fBQ[Q]) {
        return;
      }
      if (Q === "set-cookie") {
        if (B[Q]) {
          B[Q].push(Z);
        } else {
          B[Q] = [Z];
        }
      } else {
        B[Q] = B[Q] ? B[Q] + ", " + Z : Z;
      }
    });
  }
  return B;
}