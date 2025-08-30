KBA => {
  Object.defineProperty(KBA, "__esModule", {
    value: true
  });
  KBA.scanInternals = undefined;
  var xlQ = WQ();
  function vlQ(A, B, Q, Z, G) {
    return function (Y, I) {
      var W = Q;
      var J = B;
      var X = 0;
      Y.subscribe(xlQ.createOperatorSubscriber(I, function (F) {
        var V = X++;
        J = W ? A(J, F, V) : (W = true, F);
        if (Z) {
          I.next(J);
        }
      }, G && function () {
        if (W) {
          I.next(J);
        }
        I.complete();
      }));
    };
  }
  KBA.scanInternals = vlQ;
}