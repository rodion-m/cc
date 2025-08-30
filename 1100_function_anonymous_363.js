IN => {
  var ne0 = IN && IN.__read || function (A, B) {
    var Q = typeof Symbol === "function" && A[Symbol.iterator];
    if (!Q) {
      return A;
    }
    var Z = Q.call(A);
    var G;
    var Y = [];
    var I;
    try {
      while ((B === undefined || B-- > 0) && !(G = Z.next()).done) {
        Y.push(G.value);
      }
    } catch (W) {
      I = {
        error: W
      };
    } finally {
      try {
        if (G && !G.done && (Q = Z.return)) {
          Q.call(Z);
        }
      } finally {
        if (I) {
          throw I.error;
        }
      }
    }
    return Y;
  };
  var ae0 = IN && IN.__spreadArray || function (A, B) {
    for (var Q = 0, Z = B.length, G = A.length; Q < Z; Q++, G++) {
      A[G] = B[Q];
    }
    return A;
  };
  Object.defineProperty(IN, "__esModule", {
    value: true
  });
  IN.intervalProvider = undefined;
  IN.intervalProvider = {
    setInterval: function (A, B) {
      var Q = [];
      for (var Z = 2; Z < arguments.length; Z++) {
        Q[Z - 2] = arguments[Z];
      }
      var G = IN.intervalProvider.delegate;
      if (G?.setInterval) {
        return G.setInterval.apply(G, ae0([A, B], ne0(Q)));
      }
      return setInterval.apply(undefined, ae0([A, B], ne0(Q)));
    },
    clearInterval: function (A) {
      var B = IN.intervalProvider.delegate;
      return (B?.clearInterval || clearInterval)(A);
    },
    delegate: undefined
  };
}