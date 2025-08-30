Zy => {
  var MBA = Zy && Zy.__read || function (A, B) {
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
  var OBA = Zy && Zy.__spreadArray || function (A, B) {
    for (var Q = 0, Z = B.length, G = A.length; Q < Z; Q++, G++) {
      A[G] = B[Q];
    }
    return A;
  };
  Object.defineProperty(Zy, "__esModule", {
    value: true
  });
  Zy.combineLatest = undefined;
  var elQ = lK1();
  var ApQ = IB();
  var BpQ = uf();
  var QpQ = ej();
  var ZpQ = gB1();
  var GpQ = MK();
  function RBA() {
    var A = [];
    for (var B = 0; B < arguments.length; B++) {
      A[B] = arguments[B];
    }
    var Q = GpQ.popResultSelector(A);
    if (Q) {
      return ZpQ.pipe(RBA.apply(undefined, OBA([], MBA(A))), QpQ.mapOneOrManyArgs(Q));
    } else {
      return ApQ.operate(function (Z, G) {
        elQ.combineLatestInit(OBA([Z], MBA(BpQ.argsOrArgArray(A))))(G);
      });
    }
  }
  Zy.combineLatest = RBA;
}