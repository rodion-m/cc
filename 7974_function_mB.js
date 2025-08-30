function $mB(A, B) {
  let Q = B.errors.filter(W => W.code === "invalid_type" && W.received === "undefined" && W.message === "Required").map(W => String(W.path[0]));
  let Z = B.errors.filter(W => W.code === "unrecognized_keys").flatMap(W => W.keys);
  let G = B.errors.filter(W => W.code === "invalid_type" && "received" in W && W.received !== "undefined" && W.message !== "Required").map(W => {
    let J = W;
    return {
      param: String(W.path[0]),
      expected: J.expected,
      received: J.received
    };
  });
  let Y = B.message;
  let I = [];
  if (Q.length > 0) {
    let W = Q.map(J => `The required parameter \`${J}\` is missing`);
    I.push(...W);
  }
  if (Z.length > 0) {
    let W = Z.map(J => `An unexpected parameter \`${J}\` was provided`);
    I.push(...W);
  }
  if (G.length > 0) {
    let W = G.map(({
      param: J,
      expected: X,
      received: F
    }) => `The parameter \`${J}\` type is expected as \`${X}\` but provided as \`${F}\``);
    I.push(...W);
  }
  if (I.length > 0) {
    Y = `${A} failed due to the following ${I.length > 1 ? "issues" : "issue"}:
${I.join(`
`)}`;
  }
  return Y;
}