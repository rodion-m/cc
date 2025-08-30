S9A => {
  Object.defineProperty(S9A, "__esModule", {
    value: true
  });
  S9A.repeatWhen = undefined;
  var maQ = J4();
  var daQ = qJ();
  var caQ = IB();
  var P9A = WQ();
  function laQ(A) {
    return caQ.operate(function (B, Q) {
      var Z;
      var G = false;
      var Y;
      var I = false;
      var W = false;
      function J() {
        return W && I && (Q.complete(), true);
      }
      function X() {
        if (!Y) {
          Y = new daQ.Subject();
          maQ.innerFrom(A(Y)).subscribe(P9A.createOperatorSubscriber(Q, function () {
            if (Z) {
              F();
            } else {
              G = true;
            }
          }, function () {
            I = true;
            J();
          }));
        }
        return Y;
      }
      function F() {
        W = false;
        Z = B.subscribe(P9A.createOperatorSubscriber(Q, undefined, function () {
          W = true;
          if (!J()) {
            X().next();
          }
        }));
        if (G) {
          Z.unsubscribe();
          Z = null;
          G = false;
          F();
        }
      }
      F();
    });
  }
  S9A.repeatWhen = laQ;
}