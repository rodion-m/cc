k9A => {
  Object.defineProperty(k9A, "__esModule", {
    value: true
  });
  k9A.retry = undefined;
  var paQ = IB();
  var y9A = WQ();
  var iaQ = wJ();
  var naQ = By();
  var aaQ = J4();
  function saQ(A = Infinity) {
    var B;
    if (A && typeof A === "object") {
      B = A;
    } else {
      B = {
        count: A
      };
    }
    var Q = B.count;
    var Z = Q === undefined ? Infinity : Q;
    var G = B.delay;
    var Y = B.resetOnSuccess;
    var I = Y === undefined ? false : Y;
    if (Z <= 0) {
      return iaQ.identity;
    } else {
      return paQ.operate(function (W, J) {
        var X = 0;
        var F;
        function V() {
          var K = false;
          F = W.subscribe(y9A.createOperatorSubscriber(J, function (H) {
            if (I) {
              X = 0;
            }
            J.next(H);
          }, undefined, function (H) {
            if (X++ < Z) {
              function z() {
                if (F) {
                  F.unsubscribe();
                  F = null;
                  V();
                } else {
                  K = true;
                }
              }
              if (G != null) {
                var D = typeof G === "number" ? naQ.timer(G) : aaQ.innerFrom(G(H, X));
                var C = y9A.createOperatorSubscriber(J, function () {
                  C.unsubscribe();
                  z();
                }, function () {
                  J.complete();
                });
                D.subscribe(C);
              } else {
                z();
              }
            } else {
              J.error(H);
            }
          }));
          if (K) {
            F.unsubscribe();
            F = null;
            V();
          }
        }
        V();
      });
    }
  }
  k9A.retry = saQ;
}