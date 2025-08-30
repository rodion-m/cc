R9A => {
  Object.defineProperty(R9A, "__esModule", {
    value: true
  });
  R9A.repeat = undefined;
  var baQ = K$();
  var faQ = IB();
  var O9A = WQ();
  var haQ = J4();
  var gaQ = By();
  function uaQ(A) {
    var B;
    var Q = Infinity;
    var Z;
    if (A != null) {
      if (typeof A === "object") {
        B = A.count;
        Q = B === undefined ? Infinity : B;
        Z = A.delay;
      } else {
        Q = A;
      }
    }
    if (Q <= 0) {
      return function () {
        return baQ.EMPTY;
      };
    } else {
      return faQ.operate(function (G, Y) {
        var I = 0;
        var W;
        function J() {
          if (W !== null && W !== undefined) {
            W.unsubscribe();
          }
          W = null;
          if (Z != null) {
            var F = typeof Z === "number" ? gaQ.timer(Z) : haQ.innerFrom(Z(I));
            var V = O9A.createOperatorSubscriber(Y, function () {
              V.unsubscribe();
              X();
            });
            F.subscribe(V);
          } else {
            X();
          }
        }
        function X() {
          var F = false;
          W = G.subscribe(O9A.createOperatorSubscriber(Y, undefined, function () {
            if (++I < Q) {
              if (W) {
                J();
              } else {
                F = true;
              }
            } else {
              Y.complete();
            }
          }));
          if (F) {
            J();
          }
        }
        X();
      });
    }
  }
  R9A.repeat = uaQ;
}