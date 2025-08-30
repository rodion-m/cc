XN => {
  var JaQ = XN && XN.__read || function (A, B) {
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
  var XaQ = XN && XN.__spreadArray || function (A, B) {
    for (var Q = 0, Z = B.length, G = A.length; Q < Z; Q++, G++) {
      A[G] = B[Q];
    }
    return A;
  };
  Object.defineProperty(XN, "__esModule", {
    value: true
  });
  XN.onErrorResumeNext = XN.onErrorResumeNextWith = undefined;
  var FaQ = uf();
  var VaQ = Cn1();
  function V9A() {
    var A = [];
    for (var B = 0; B < arguments.length; B++) {
      A[B] = arguments[B];
    }
    var Q = FaQ.argsOrArgArray(A);
    return function (Z) {
      return VaQ.onErrorResumeNext.apply(undefined, XaQ([Z], JaQ(Q)));
    };
  }
  XN.onErrorResumeNextWith = V9A;
  XN.onErrorResumeNext = V9A;
}