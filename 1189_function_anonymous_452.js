BBA => {
  Object.defineProperty(BBA, "__esModule", {
    value: true
  });
  BBA.buffer = undefined;
  var IlQ = IB();
  var WlQ = $J();
  var ABA = WQ();
  var JlQ = J4();
  function XlQ(A) {
    return IlQ.operate(function (B, Q) {
      var Z = [];
      B.subscribe(ABA.createOperatorSubscriber(Q, function (G) {
        return Z.push(G);
      }, function () {
        Q.next(Z);
        Q.complete();
      }));
      JlQ.innerFrom(A).subscribe(ABA.createOperatorSubscriber(Q, function () {
        var G = Z;
        Z = [];
        Q.next(G);
      }, WlQ.noop));
      return function () {
        Z = null;
      };
    });
  }
  BBA.buffer = XlQ;
}