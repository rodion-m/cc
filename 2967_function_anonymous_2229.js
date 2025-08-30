pT5 => {
  function cT5(A, B) {
    if (Math.abs(A.length - B.length) > 3) {
      return Math.max(A.length, B.length);
    }
    let Q = [];
    for (let Z = 0; Z <= A.length; Z++) {
      Q[Z] = [Z];
    }
    for (let Z = 0; Z <= B.length; Z++) {
      Q[0][Z] = Z;
    }
    for (let Z = 1; Z <= B.length; Z++) {
      for (let G = 1; G <= A.length; G++) {
        let Y = 1;
        if (A[G - 1] === B[Z - 1]) {
          Y = 0;
        } else {
          Y = 1;
        }
        Q[G][Z] = Math.min(Q[G - 1][Z] + 1, Q[G][Z - 1] + 1, Q[G - 1][Z - 1] + Y);
        if (G > 1 && Z > 1 && A[G - 1] === B[Z - 2] && A[G - 2] === B[Z - 1]) {
          Q[G][Z] = Math.min(Q[G][Z], Q[G - 2][Z - 2] + 1);
        }
      }
    }
    return Q[A.length][B.length];
  }
  function lT5(A, B) {
    if (!B || B.length === 0) {
      return "";
    }
    B = Array.from(new Set(B));
    let Q = A.startsWith("--");
    if (Q) {
      A = A.slice(2);
      B = B.map(I => I.slice(2));
    }
    let Z = [];
    let G = 3;
    let Y = 0.4;
    B.forEach(I => {
      if (I.length <= 1) {
        return;
      }
      let W = cT5(A, I);
      let J = Math.max(A.length, I.length);
      if ((J - W) / J > Y) {
        if (W < G) {
          G = W;
          Z = [I];
        } else if (W === G) {
          Z.push(I);
        }
      }
    });
    Z.sort((I, W) => I.localeCompare(W));
    if (Q) {
      Z = Z.map(I => `--${I}`);
    }
    if (Z.length > 1) {
      return `
(Did you mean one of ${Z.join(", ")}?)`;
    }
    if (Z.length === 1) {
      return `
(Did you mean ${Z[0]}?)`;
    }
    return "";
  }
  pT5.suggestSimilar = lT5;
}