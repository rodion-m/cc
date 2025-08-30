up => {
  var NnQ = up && up.__values || function (A) {
    var B = typeof Symbol === "function" && Symbol.iterator;
    var Q = B && A[B];
    var Z = 0;
    if (Q) {
      return Q.call(A);
    }
    if (A && typeof A.length === "number") {
      return {
        next: function () {
          if (A && Z >= A.length) {
            A = undefined;
          }
          return {
            value: A && A[Z++],
            done: !A
          };
        }
      };
    }
    throw new TypeError(B ? "Object is not iterable." : "Symbol.iterator is not defined.");
  };
  Object.defineProperty(up, "__esModule", {
    value: true
  });
  up.takeLast = undefined;
  var LnQ = K$();
  var MnQ = IB();
  var OnQ = WQ();
  function RnQ(A) {
    if (A <= 0) {
      return function () {
        return LnQ.EMPTY;
      };
    } else {
      return MnQ.operate(function (B, Q) {
        var Z = [];
        B.subscribe(OnQ.createOperatorSubscriber(Q, function (G) {
          Z.push(G);
          if (A < Z.length) {
            Z.shift();
          }
        }, function () {
          var G;
          var Y;
          try {
            for (var I = NnQ(Z), W = I.next(); !W.done; W = I.next()) {
              var J = W.value;
              Q.next(J);
            }
          } catch (X) {
            G = {
              error: X
            };
          } finally {
            try {
              if (W && !W.done && (Y = I.return)) {
                Y.call(I);
              }
            } finally {
              if (G) {
                throw G.error;
              }
            }
          }
          Q.complete();
        }, undefined, function () {
          Z = null;
        }));
      });
    }
  }
  up.takeLast = RnQ;
}