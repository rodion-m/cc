mBA => {
  Object.defineProperty(mBA, "__esModule", {
    value: true
  });
  mBA.debounce = undefined;
  var xpQ = IB();
  var vpQ = $J();
  var uBA = WQ();
  var bpQ = J4();
  function fpQ(A) {
    return xpQ.operate(function (B, Q) {
      var Z = false;
      var G = null;
      var Y = null;
      function I() {
        if (Y !== null && Y !== undefined) {
          Y.unsubscribe();
        }
        Y = null;
        if (Z) {
          Z = false;
          var W = G;
          G = null;
          Q.next(W);
        }
      }
      B.subscribe(uBA.createOperatorSubscriber(Q, function (W) {
        if (Y !== null && Y !== undefined) {
          Y.unsubscribe();
        }
        Z = true;
        G = W;
        Y = uBA.createOperatorSubscriber(Q, I, vpQ.noop);
        bpQ.innerFrom(A(W)).subscribe(Y);
      }, function () {
        I();
        Q.complete();
      }, undefined, function () {
        G = Y = null;
      }));
    });
  }
  mBA.debounce = fpQ;
}