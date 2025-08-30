function Vo2(A, B, Q, Z) {
  if (A.length !== 3) {
    throw new Error(`Wrong number of arguments to \`#${Q}\` predicate. Expected 2, got ${A.length - 1}`);
  }
  if (!Io2(A[1])) {
    throw new Error(`First argument of \`#${Q}\` predicate must be a capture. Got "${A[1].value}"`);
  }
  let G = Q === "eq?" || Q === "any-eq?";
  let Y = !Q.startsWith("any-");
  if (Io2(A[2])) {
    let I = A[1].name;
    let W = A[2].name;
    Z[B].push(J => {
      let X = [];
      let F = [];
      for (let K of J) {
        if (K.name === I) {
          X.push(K.node);
        }
        if (K.name === W) {
          F.push(K.node);
        }
      }
      let V = p0((K, H, z) => {
        if (z) {
          return K.text === H.text;
        } else {
          return K.text !== H.text;
        }
      }, "compare");
      if (Y) {
        return X.every(K => F.some(H => V(K, H, G)));
      } else {
        return X.some(K => F.some(H => V(K, H, G)));
      }
    });
  } else {
    let I = A[1].name;
    let W = A[2].value;
    let J = p0(F => F.text === W, "matches");
    let X = p0(F => F.text !== W, "doesNotMatch");
    Z[B].push(F => {
      let V = [];
      for (let H of F) {
        if (H.name === I) {
          V.push(H.node);
        }
      }
      let K = G ? J : X;
      if (Y) {
        return V.every(K);
      } else {
        return V.some(K);
      }
    });
  }
}