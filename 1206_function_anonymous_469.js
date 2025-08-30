Iy => {
  var wpQ = Iy && Iy.__read || function (A, B) {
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
  var qpQ = Iy && Iy.__spreadArray || function (A, B) {
    for (var Q = 0, Z = B.length, G = A.length; Q < Z; Q++, G++) {
      A[G] = B[Q];
    }
    return A;
  };
  Object.defineProperty(Iy, "__esModule", {
    value: true
  });
  Iy.concatWith = undefined;
  var NpQ = xn1();
  function LpQ() {
    var A = [];
    for (var B = 0; B < arguments.length; B++) {
      A[B] = arguments[B];
    }
    return NpQ.concat.apply(undefined, qpQ([], wpQ(A)));
  }
  Iy.concatWith = LpQ;
}