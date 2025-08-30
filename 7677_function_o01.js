function o01(A, B, Q = "userSettings") {
  let Z = B.filter(X => {
    if (X.name === v3) {
      return false;
    }
    if (Q !== "built-in" && aR0.has(X.name)) {
      return false;
    }
    return true;
  });
  if (A.includes("*")) {
    return {
      hasWildcard: true,
      validTools: [],
      invalidTools: [],
      resolvedTools: Z
    };
  }
  let G = new Map();
  for (let X of Z) {
    G.set(X.name, X);
  }
  let Y = [];
  let I = [];
  let W = [];
  let J = new Set();
  for (let X of A) {
    let {
      toolName: F
    } = Xz(X);
    if (F === v3) {
      Y.push(X);
      continue;
    }
    let V = G.get(F);
    if (V) {
      Y.push(X);
      if (!J.has(V)) {
        W.push(V);
        J.add(V);
      }
    } else {
      I.push(X);
    }
  }
  return {
    hasWildcard: false,
    validTools: Y,
    invalidTools: I,
    resolvedTools: W
  };
}