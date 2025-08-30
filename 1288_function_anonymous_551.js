Ky => {
  var t4A = Ky && Ky.__read || function (A, B) {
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
  var e4A = Ky && Ky.__spreadArray || function (A, B) {
    for (var Q = 0, Z = B.length, G = A.length; Q < Z; Q++, G++) {
      A[G] = B[Q];
    }
    return A;
  };
  Object.defineProperty(Ky, "__esModule", {
    value: true
  });
  Ky.withLatestFrom = undefined;
  var IoQ = IB();
  var A6A = WQ();
  var WoQ = J4();
  var JoQ = wJ();
  var XoQ = $J();
  var FoQ = MK();
  function VoQ() {
    var A = [];
    for (var B = 0; B < arguments.length; B++) {
      A[B] = arguments[B];
    }
    var Q = FoQ.popResultSelector(A);
    return IoQ.operate(function (Z, G) {
      var Y = A.length;
      var I = new Array(Y);
      var W = A.map(function () {
        return false;
      });
      var J = false;
      function X(V) {
        WoQ.innerFrom(A[V]).subscribe(A6A.createOperatorSubscriber(G, function (K) {
          I[V] = K;
          if (!J && !W[V]) {
            W[V] = true;
            if (J = W.every(JoQ.identity)) {
              W = null;
            }
          }
        }, XoQ.noop));
      }
      for (var F = 0; F < Y; F++) {
        X(F);
      }
      Z.subscribe(A6A.createOperatorSubscriber(G, function (V) {
        if (J) {
          var K = e4A([V], t4A(I));
          G.next(Q ? Q.apply(undefined, e4A([], t4A(K))) : K);
        }
      }));
    });
  }
  Ky.withLatestFrom = VoQ;
}