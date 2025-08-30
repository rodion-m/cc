function Ko2(A, B, Q, Z) {
  if (A.length !== 3) {
    throw new Error(`Wrong number of arguments to \`#${Q}\` predicate. Expected 2, got ${A.length - 1}.`);
  }
  if (A[1].type !== "capture") {
    throw new Error(`First argument of \`#${Q}\` predicate must be a capture. Got "${A[1].value}".`);
  }
  if (A[2].type !== "string") {
    throw new Error(`Second argument of \`#${Q}\` predicate must be a string. Got @${A[2].name}.`);
  }
  let G = Q === "match?" || Q === "any-match?";
  let Y = !Q.startsWith("any-");
  let I = A[1].name;
  let W = new RegExp(A[2].value);
  Z[B].push(J => {
    let X = [];
    for (let V of J) {
      if (V.name === I) {
        X.push(V.node.text);
      }
    }
    let F = p0((V, K) => {
      if (K) {
        return W.test(V);
      } else {
        return !W.test(V);
      }
    }, "test");
    if (X.length === 0) {
      return !G;
    }
    if (Y) {
      return X.every(V => F(V, G));
    } else {
      return X.some(V => F(V, G));
    }
  });
}