r2A => {
  Object.defineProperty(r2A, "__esModule", {
    value: true
  });
  r2A.audit = undefined;
  var ecQ = IB();
  var AlQ = J4();
  var s2A = WQ();
  function BlQ(A) {
    return ecQ.operate(function (B, Q) {
      var Z = false;
      var G = null;
      var Y = null;
      var I = false;
      function W() {
        if (Y !== null && Y !== undefined) {
          Y.unsubscribe();
        }
        Y = null;
        if (Z) {
          Z = false;
          var X = G;
          G = null;
          Q.next(X);
        }
        if (I) {
          Q.complete();
        }
      }
      function J() {
        Y = null;
        if (I) {
          Q.complete();
        }
      }
      B.subscribe(s2A.createOperatorSubscriber(Q, function (X) {
        Z = true;
        G = X;
        if (!Y) {
          AlQ.innerFrom(A(X)).subscribe(Y = s2A.createOperatorSubscriber(Q, W, J));
        }
      }, function () {
        I = true;
        if (!Z || !Y || Y.closed) {
          Q.complete();
        }
      }));
    });
  }
  r2A.audit = BlQ;
}