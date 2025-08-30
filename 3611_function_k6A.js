function k6A(A, B, Q, Z) {
  let G = 0;
  let Y = "";
  do {
    let I = A[Z - 1] === "\r";
    Y += A.slice(G, I ? Z - 1 : Z) + B + (I ? `\r
` : `
`) + Q;
    G = Z + 1;
    Z = A.indexOf(`
`, G);
  } while (Z !== -1);
  Y += A.slice(G);
  return Y;
}