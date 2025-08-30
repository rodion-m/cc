Jy => {
  var inQ = Jy && Jy.__read || function (A, B) {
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
  var nnQ = Jy && Jy.__spreadArray || function (A, B) {
    for (var Q = 0, Z = B.length, G = A.length; Q < Z; Q++, G++) {
      A[G] = B[Q];
    }
    return A;
  };
  Object.defineProperty(Jy, "__esModule", {
    value: true
  });
  Jy.merge = undefined;
  var anQ = IB();
  var snQ = yp();
  var Y9A = MK();
  var rnQ = wR();
  function onQ() {
    var A = [];
    for (var B = 0; B < arguments.length; B++) {
      A[B] = arguments[B];
    }
    var Q = Y9A.popScheduler(A);
    var Z = Y9A.popNumber(A, Infinity);
    return anQ.operate(function (G, Y) {
      snQ.mergeAll(Z)(rnQ.from(nnQ([G], inQ(A)), Q)).subscribe(Y);
    });
  }
  Jy.merge = onQ;
}