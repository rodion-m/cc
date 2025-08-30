dp => {
  var hrQ = dp && dp.__values || function (A) {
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
  Object.defineProperty(dp, "__esModule", {
    value: true
  });
  dp.windowCount = undefined;
  var c4A = qJ();
  var grQ = IB();
  var urQ = WQ();
  function mrQ(A, B = 0) {
    var Q = B > 0 ? B : A;
    return grQ.operate(function (Z, G) {
      var Y = [new c4A.Subject()];
      var I = [];
      var W = 0;
      G.next(Y[0].asObservable());
      Z.subscribe(urQ.createOperatorSubscriber(G, function (J) {
        var X;
        var F;
        try {
          for (var V = hrQ(Y), K = V.next(); !K.done; K = V.next()) {
            var H = K.value;
            H.next(J);
          }
        } catch (C) {
          X = {
            error: C
          };
        } finally {
          try {
            if (K && !K.done && (F = V.return)) {
              F.call(V);
            }
          } finally {
            if (X) {
              throw X.error;
            }
          }
        }
        var z = W - A + 1;
        if (z >= 0 && z % Q === 0) {
          Y.shift().complete();
        }
        if (++W % Q === 0) {
          var D = new c4A.Subject();
          Y.push(D);
          G.next(D.asObservable());
        }
      }, function () {
        while (Y.length > 0) {
          Y.shift().complete();
        }
        G.complete();
      }, function (J) {
        while (Y.length > 0) {
          Y.shift().error(J);
        }
        G.error(J);
      }, function () {
        I = null;
        Y = null;
      }));
    });
  }
  dp.windowCount = mrQ;
}