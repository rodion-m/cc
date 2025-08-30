FQA => {
  Object.defineProperty(FQA, "__esModule", {
    value: true
  });
  FQA.distinctUntilChanged = undefined;
  var EiQ = wJ();
  var $iQ = IB();
  var wiQ = WQ();
  function qiQ(A, B = EiQ.identity) {
    A = A ?? NiQ;
    return $iQ.operate(function (Q, Z) {
      var G;
      var Y = true;
      Q.subscribe(wiQ.createOperatorSubscriber(Z, function (I) {
        var W = B(I);
        if (Y || !A(G, W)) {
          Y = false;
          G = W;
          Z.next(I);
        }
      }));
    });
  }
  FQA.distinctUntilChanged = qiQ;
  function NiQ(A, B) {
    return A === B;
  }
}