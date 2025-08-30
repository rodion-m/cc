FBA => {
  Object.defineProperty(FBA, "__esModule", {
    value: true
  });
  FBA.catchError = undefined;
  var ylQ = J4();
  var klQ = WQ();
  var _lQ = IB();
  function XBA(A) {
    return _lQ.operate(function (B, Q) {
      var Z = null;
      var G = false;
      var Y;
      Z = B.subscribe(klQ.createOperatorSubscriber(Q, undefined, undefined, function (I) {
        Y = ylQ.innerFrom(A(I, XBA(A)(B)));
        if (Z) {
          Z.unsubscribe();
          Z = null;
          Y.subscribe(Q);
        } else {
          G = true;
        }
      }));
      if (G) {
        Z.unsubscribe();
        Z = null;
        Y.subscribe(Q);
      }
    });
  }
  FBA.catchError = XBA;
}