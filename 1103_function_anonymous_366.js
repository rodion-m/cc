WN => {
  var OhQ = WN && WN.__read || function (A, B) {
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
  var RhQ = WN && WN.__spreadArray || function (A, B) {
    for (var Q = 0, Z = B.length, G = A.length; Q < Z; Q++, G++) {
      A[G] = B[Q];
    }
    return A;
  };
  Object.defineProperty(WN, "__esModule", {
    value: true
  });
  WN.immediateProvider = undefined;
  var B1A = A1A();
  var ThQ = B1A.Immediate.setImmediate;
  var PhQ = B1A.Immediate.clearImmediate;
  WN.immediateProvider = {
    setImmediate: function () {
      var A = [];
      for (var B = 0; B < arguments.length; B++) {
        A[B] = arguments[B];
      }
      var Q = WN.immediateProvider.delegate;
      return (Q?.setImmediate || ThQ).apply(undefined, RhQ([], OhQ(A)));
    },
    clearImmediate: function (A) {
      var B = WN.immediateProvider.delegate;
      return (B?.clearImmediate || PhQ)(A);
    },
    delegate: undefined
  };
}