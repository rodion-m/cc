cp => {
  var rrQ = cp && cp.__values || function (A) {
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
  Object.defineProperty(cp, "__esModule", {
    value: true
  });
  cp.windowToggle = undefined;
  var orQ = qJ();
  var trQ = Zz();
  var erQ = IB();
  var n4A = J4();
  var la1 = WQ();
  var a4A = $J();
  var AoQ = ER();
  function BoQ(A, B) {
    return erQ.operate(function (Q, Z) {
      var G = [];
      function Y(I) {
        while (G.length > 0) {
          G.shift().error(I);
        }
        Z.error(I);
      }
      n4A.innerFrom(A).subscribe(la1.createOperatorSubscriber(Z, function (I) {
        var W = new orQ.Subject();
        G.push(W);
        var J = new trQ.Subscription();
        function X() {
          AoQ.arrRemove(G, W);
          W.complete();
          J.unsubscribe();
        }
        var F;
        try {
          F = n4A.innerFrom(B(I));
        } catch (V) {
          Y(V);
          return;
        }
        Z.next(W.asObservable());
        J.add(F.subscribe(la1.createOperatorSubscriber(Z, X, a4A.noop, Y)));
      }, a4A.noop));
      Q.subscribe(la1.createOperatorSubscriber(Z, function (I) {
        var W;
        var J;
        var X = G.slice();
        try {
          for (var F = rrQ(X), V = F.next(); !V.done; V = F.next()) {
            var K = V.value;
            K.next(I);
          }
        } catch (H) {
          W = {
            error: H
          };
        } finally {
          try {
            if (V && !V.done && (J = F.return)) {
              J.call(F);
            }
          } finally {
            if (W) {
              throw W.error;
            }
          }
        }
      }, function () {
        while (G.length > 0) {
          G.shift().complete();
        }
        Z.complete();
      }, Y, function () {
        while (G.length > 0) {
          G.shift().unsubscribe();
        }
      }));
    });
  }
  cp.windowToggle = BoQ;
}