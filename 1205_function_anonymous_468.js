Yy => {
  var HpQ = Yy && Yy.__read || function (A, B) {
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
  var zpQ = Yy && Yy.__spreadArray || function (A, B) {
    for (var Q = 0, Z = B.length, G = A.length; Q < Z; Q++, G++) {
      A[G] = B[Q];
    }
    return A;
  };
  Object.defineProperty(Yy, "__esModule", {
    value: true
  });
  Yy.concat = undefined;
  var DpQ = IB();
  var CpQ = cB1();
  var UpQ = MK();
  var EpQ = wR();
  function $pQ() {
    var A = [];
    for (var B = 0; B < arguments.length; B++) {
      A[B] = arguments[B];
    }
    var Q = UpQ.popScheduler(A);
    return DpQ.operate(function (Z, G) {
      CpQ.concatAll()(EpQ.from(zpQ([Z], HpQ(A)), Q)).subscribe(G);
    });
  }
  Yy.concat = $pQ;
}