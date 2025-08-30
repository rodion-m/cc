nBA => {
  Object.defineProperty(nBA, "__esModule", {
    value: true
  });
  nBA.take = undefined;
  var ppQ = K$();
  var ipQ = IB();
  var npQ = WQ();
  function apQ(A) {
    if (A <= 0) {
      return function () {
        return ppQ.EMPTY;
      };
    } else {
      return ipQ.operate(function (B, Q) {
        var Z = 0;
        B.subscribe(npQ.createOperatorSubscriber(Q, function (G) {
          if (++Z <= A) {
            Q.next(G);
            if (A <= Z) {
              Q.complete();
            }
          }
        }));
      });
    }
  }
  nBA.take = apQ;
}