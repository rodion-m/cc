function CP2(A, B = "") {
  let Q = B === null;
  let Z = Q ? "" : G06(B);
  if (A.mode === "IN_PASTE") {
    if ((A.incomplete.slice(-SR1.length + 1) + Z).indexOf(SR1) === -1) {
      return [[], {
        ...A,
        incomplete: A.incomplete + Z
      }];
    }
  }
  let G = A.incomplete + Z;
  let Y = {
    ...A,
    incomplete: ""
  };
  let I = [];
  let W = {
    NORMAL: () => {
      let J = Q06.exec(G);
      G = G.substring(J[0].length);
      let X = J[1];
      if (!J[2] && !Q) {
        let F = Z06.exec(X);
        Y.incomplete = F[2];
        X = F[1];
      }
      if (X) {
        I.push(zP2(X));
      }
      if (J[2] === A06) {
        Y.mode = "IN_PASTE";
      } else if (J[2]) {
        I.push(zP2(J[2]));
      }
    },
    IN_PASTE: () => {
      let J = G.indexOf(SR1);
      if (J === -1) {
        if (!Q) {
          Y.incomplete = G;
          G = "";
          return;
        }
        J = G.length;
      }
      let X = G.substring(0, J);
      if (X) {
        I.push(B06(X));
      }
      G = G.substring(J + SR1.length);
      Y.mode = "NORMAL";
    }
  };
  while (G) {
    W[Y.mode]();
  }
  return [I, Y];
}