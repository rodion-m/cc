GN => {
  var ot0 = GN && GN.__read || function (A, B) {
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
  var tt0 = GN && GN.__spreadArray || function (A, B) {
    for (var Q = 0, Z = B.length, G = A.length; Q < Z; Q++, G++) {
      A[G] = B[Q];
    }
    return A;
  };
  Object.defineProperty(GN, "__esModule", {
    value: true
  });
  GN.timeoutProvider = undefined;
  GN.timeoutProvider = {
    setTimeout: function (A, B) {
      var Q = [];
      for (var Z = 2; Z < arguments.length; Z++) {
        Q[Z - 2] = arguments[Z];
      }
      var G = GN.timeoutProvider.delegate;
      if (G?.setTimeout) {
        return G.setTimeout.apply(G, tt0([A, B], ot0(Q)));
      }
      return setTimeout.apply(undefined, tt0([A, B], ot0(Q)));
    },
    clearTimeout: function (A) {
      var B = GN.timeoutProvider.delegate;
      return (B?.clearTimeout || clearTimeout)(A);
    },
    delegate: undefined
  };
}