V$ => {
  var _e0 = V$ && V$.__read || function (A, B) {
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
  var xe0 = V$ && V$.__spreadArray || function (A, B) {
    for (var Q = 0, Z = B.length, G = A.length; Q < Z; Q++, G++) {
      A[G] = B[Q];
    }
    return A;
  };
  Object.defineProperty(V$, "__esModule", {
    value: true
  });
  V$.animationFrameProvider = undefined;
  var ofQ = Zz();
  V$.animationFrameProvider = {
    schedule: function (A) {
      var B = requestAnimationFrame;
      var Q = cancelAnimationFrame;
      var Z = V$.animationFrameProvider.delegate;
      if (Z) {
        B = Z.requestAnimationFrame;
        Q = Z.cancelAnimationFrame;
      }
      var G = B(function (Y) {
        Q = undefined;
        A(Y);
      });
      return new ofQ.Subscription(function () {
        if (Q === null || Q === undefined) {
          return undefined;
        } else {
          return Q(G);
        }
      });
    },
    requestAnimationFrame: function () {
      var A = [];
      for (var B = 0; B < arguments.length; B++) {
        A[B] = arguments[B];
      }
      var Q = V$.animationFrameProvider.delegate;
      return (Q?.requestAnimationFrame || requestAnimationFrame).apply(undefined, xe0([], _e0(A)));
    },
    cancelAnimationFrame: function () {
      var A = [];
      for (var B = 0; B < arguments.length; B++) {
        A[B] = arguments[B];
      }
      var Q = V$.animationFrameProvider.delegate;
      return (Q?.cancelAnimationFrame || cancelAnimationFrame).apply(undefined, xe0([], _e0(A)));
    },
    delegate: undefined
  };
}