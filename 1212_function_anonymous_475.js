pBA => {
  Object.defineProperty(pBA, "__esModule", {
    value: true
  });
  pBA.defaultIfEmpty = undefined;
  var dpQ = IB();
  var cpQ = WQ();
  function lpQ(A) {
    return dpQ.operate(function (B, Q) {
      var Z = false;
      B.subscribe(cpQ.createOperatorSubscriber(Q, function (G) {
        Z = true;
        Q.next(G);
      }, function () {
        if (!Z) {
          Q.next(A);
        }
        Q.complete();
      }));
    });
  }
  pBA.defaultIfEmpty = lpQ;
}