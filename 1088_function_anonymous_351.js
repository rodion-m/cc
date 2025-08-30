Pe0 => {
  Object.defineProperty(Pe0, "__esModule", {
    value: true
  });
  Pe0.refCount = undefined;
  var dfQ = IB();
  var cfQ = WQ();
  function lfQ() {
    return dfQ.operate(function (A, B) {
      var Q = null;
      A._refCount++;
      var Z = cfQ.createOperatorSubscriber(B, undefined, undefined, undefined, function () {
        if (!A || A._refCount <= 0 || --A._refCount > 0) {
          Q = null;
          return;
        }
        var G = A._connection;
        var Y = Q;
        Q = null;
        if (G && (!Y || G === Y)) {
          G.unsubscribe();
        }
        B.unsubscribe();
      });
      A.subscribe(Z);
      if (!Z.closed) {
        Q = A.connect();
      }
    });
  }
  Pe0.refCount = lfQ;
}