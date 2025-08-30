function (A) {
  A.assertEqual = G => {};
  function B(G) {}
  A.assertIs = B;
  function Q(G) {
    throw new Error();
  }
  A.assertNever = Q;
  A.arrayToEnum = G => {
    let Y = {};
    for (let I of G) {
      Y[I] = I;
    }
    return Y;
  };
  A.getValidEnumValues = G => {
    let Y = A.objectKeys(G).filter(W => typeof G[G[W]] !== "number");
    let I = {};
    for (let W of Y) {
      I[W] = G[W];
    }
    return A.objectValues(I);
  };
  A.objectValues = G => {
    return A.objectKeys(G).map(function (Y) {
      return G[Y];
    });
  };
  A.objectKeys = typeof Object.keys === "function" ? G => Object.keys(G) : G => {
    let Y = [];
    for (let I in G) {
      if (Object.prototype.hasOwnProperty.call(G, I)) {
        Y.push(I);
      }
    }
    return Y;
  };
  A.find = (G, Y) => {
    for (let I of G) {
      if (Y(I)) {
        return I;
      }
    }
    return;
  };
  A.isInteger = typeof Number.isInteger === "function" ? G => Number.isInteger(G) : G => typeof G === "number" && Number.isFinite(G) && Math.floor(G) === G;
  function Z(G, Y = " | ") {
    return G.map(I => typeof I === "string" ? `'${I}'` : I).join(Y);
  }
  A.joinValues = Z;
  A.jsonStringifyReplacer = (G, Y) => {
    if (typeof Y === "bigint") {
      return Y.toString();
    }
    return Y;
  };
}