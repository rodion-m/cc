Du0 => {
  Object.defineProperty(Du0, "__esModule", {
    value: true
  });
  function Hu0(A, B, Q) {
    let Z = B.match(/([a-z_]+)\.(.*)/i);
    if (Z === null) {
      A[B] = Q;
    } else {
      let G = A[Z[1]];
      Hu0(G, Z[2], Q);
    }
  }
  function zIQ(A, B, Q = {}) {
    if (Array.isArray(B)) {
      return zu0(A, B, Q);
    } else {
      return DIQ(A, B, Q);
    }
  }
  function zu0(A, B, Q) {
    let Z = B.find(G => G.name === A.name);
    if (Z) {
      for (let [G, Y] of Object.entries(Q)) {
        Hu0(Z, G, Y);
      }
      return B;
    }
    return [...B, A];
  }
  function DIQ(A, B, Q) {
    return G => {
      let Y = B(G);
      if (A.allowExclusionByUser) {
        if (!Y.find(W => W.name === A.name)) {
          return Y;
        }
      }
      return zu0(A, Y, Q);
    };
  }
  Du0.addOrUpdateIntegration = zIQ;
}