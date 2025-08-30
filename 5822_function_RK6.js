(A = cc2) => function B(Q, ...Z) {
  if (Q.length === 1) {
    return Q[0];
  }
  let G = false;
  let Y = [];
  let I = Q.reduce((F, V, K) => {
    if (/[?#]/.test(V)) {
      G = true;
    }
    let H = Z[K];
    let z = (G ? encodeURIComponent : A)("" + H);
    if (K !== Z.length && (H == null || typeof H === "object" && H.toString === Object.getPrototypeOf(Object.getPrototypeOf(H.hasOwnProperty ?? dc2) ?? dc2)?.toString)) {
      z = H + "";
      Y.push({
        start: F.length + V.length,
        length: z.length,
        error: `Value of type ${Object.prototype.toString.call(H).slice(8, -1)} is not a valid path parameter`
      });
    }
    return F + V + (K === Z.length ? "" : z);
  }, "");
  let W = I.split(/[?#]/, 1)[0];
  let J = /(?<=^|\/)(?:\.|%2e){1,2}(?=\/|$)/gi;
  let X;
  while ((X = J.exec(W)) !== null) {
    Y.push({
      start: X.index,
      length: X[0].length,
      error: `Value "${X[0]}" can't be safely passed as a path parameter`
    });
  }
  Y.sort((F, V) => F.start - V.start);
  if (Y.length > 0) {
    let F = 0;
    let V = Y.reduce((K, H) => {
      let z = " ".repeat(H.start - F);
      let D = "^".repeat(H.length);
      F = H.start + H.length;
      return K + z + D;
    }, "");
    throw new LQ(`Path parameters result in path with invalid segments:
${Y.map(K => K.error).join(`
`)}
${I}
${V}`);
  }
  return I;
}