function z0B(A, B, Q, Z = 4) {
  let Y = (A.split(B)[0] ?? "").split(/\r?\n/).length - 1;
  let I = K0B(A, B, Q).split(/\r?\n/);
  let W = Math.max(0, Y - Z);
  let J = Y + Z + Q.split(/\r?\n/).length;
  return {
    snippet: I.slice(W, J).join(`
`),
    startLine: W + 1
  };
}