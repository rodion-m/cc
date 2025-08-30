bp => {
  var NlQ = bp && bp.__values || function (A) {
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
  Object.defineProperty(bp, "__esModule", {
    value: true
  });
  bp.bufferToggle = undefined;
  var LlQ = Zz();
  var MlQ = IB();
  var GBA = J4();
  var Mn1 = WQ();
  var YBA = $J();
  var OlQ = ER();
  function RlQ(A, B) {
    return MlQ.operate(function (Q, Z) {
      var G = [];
      GBA.innerFrom(A).subscribe(Mn1.createOperatorSubscriber(Z, function (Y) {
        var I = [];
        G.push(I);
        var W = new LlQ.Subscription();
        function J() {
          OlQ.arrRemove(G, I);
          Z.next(I);
          W.unsubscribe();
        }
        W.add(GBA.innerFrom(B(Y)).subscribe(Mn1.createOperatorSubscriber(Z, J, YBA.noop)));
      }, YBA.noop));
      Q.subscribe(Mn1.createOperatorSubscriber(Z, function (Y) {
        var I;
        var W;
        try {
          for (var J = NlQ(G), X = J.next(); !X.done; X = J.next()) {
            var F = X.value;
            F.push(Y);
          }
        } catch (V) {
          I = {
            error: V
          };
        } finally {
          try {
            if (X && !X.done && (W = J.return)) {
              W.call(J);
            }
          } finally {
            if (I) {
              throw I.error;
            }
          }
        }
      }, function () {
        while (G.length > 0) {
          Z.next(G.shift());
        }
        Z.complete();
      }));
    });
  }
  bp.bufferToggle = RlQ;
}