function Ho2(A, B, Q, Z) {
  if (A.length < 2) {
    throw new Error(`Wrong number of arguments to \`#${Q}\` predicate. Expected at least 1. Got ${A.length - 1}.`);
  }
  if (A[1].type !== "capture") {
    throw new Error(`First argument of \`#${Q}\` predicate must be a capture. Got "${A[1].value}".`);
  }
  let G = Q === "any-of?";
  let Y = A[1].name;
  let I = A.slice(2);
  if (!I.every(QH0)) {
    throw new Error(`Arguments to \`#${Q}\` predicate must be strings.".`);
  }
  let W = I.map(J => J.value);
  Z[B].push(J => {
    let X = [];
    for (let F of J) {
      if (F.name === Y) {
        X.push(F.node.text);
      }
    }
    if (X.length === 0) {
      return !G;
    }
    return X.every(F => W.includes(F)) === G;
  });
}