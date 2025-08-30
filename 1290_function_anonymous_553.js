Hy => {
  var DoQ = Hy && Hy.__read || function (A, B) {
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
  var CoQ = Hy && Hy.__spreadArray || function (A, B) {
    for (var Q = 0, Z = B.length, G = A.length; Q < Z; Q++, G++) {
      A[G] = B[Q];
    }
    return A;
  };
  Object.defineProperty(Hy, "__esModule", {
    value: true
  });
  Hy.zip = undefined;
  var UoQ = iK1();
  var EoQ = IB();
  function $oQ() {
    var A = [];
    for (var B = 0; B < arguments.length; B++) {
      A[B] = arguments[B];
    }
    return EoQ.operate(function (Q, Z) {
      UoQ.zip.apply(undefined, CoQ([Q], DoQ(A))).subscribe(Z);
    });
  }
  Hy.zip = $oQ;
}