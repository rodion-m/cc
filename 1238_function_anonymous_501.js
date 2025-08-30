aQA => {
  Object.defineProperty(aQA, "__esModule", {
    value: true
  });
  aQA.materialize = undefined;
  var Aa1 = dK1();
  var xnQ = IB();
  var vnQ = WQ();
  function bnQ() {
    return xnQ.operate(function (A, B) {
      A.subscribe(vnQ.createOperatorSubscriber(B, function (Q) {
        B.next(Aa1.Notification.createNext(Q));
      }, function () {
        B.next(Aa1.Notification.createComplete());
        B.complete();
      }, function (Q) {
        B.next(Aa1.Notification.createError(Q));
        B.complete();
      }));
    });
  }
  aQA.materialize = bnQ;
}