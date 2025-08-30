function p6A(A, B = [], Q = ZQ1.DEFAULT) {
  let Z = null;
  let G = [];
  let Y = [];
  function I(J) {
    if (Array.isArray(G)) {
      G.push(J);
    } else if (Z !== null) {
      G[Z] = J;
    }
  }
  Ks1(A, {
    onObjectBegin: () => {
      let J = {};
      I(J);
      Y.push(G);
      G = J;
      Z = null;
    },
    onObjectProperty: J => {
      Z = J;
    },
    onObjectEnd: () => {
      G = Y.pop();
    },
    onArrayBegin: () => {
      let J = [];
      I(J);
      Y.push(G);
      G = J;
      Z = null;
    },
    onArrayEnd: () => {
      G = Y.pop();
    },
    onLiteralValue: I,
    onError: (J, X, F) => {
      B.push({
        error: J,
        offset: X,
        length: F
      });
    }
  }, Q);
  return G[0];
}