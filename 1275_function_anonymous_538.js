q4A => {
  Object.defineProperty(q4A, "__esModule", {
    value: true
  });
  q4A.takeUntil = undefined;
  var QrQ = IB();
  var ZrQ = WQ();
  var GrQ = J4();
  var YrQ = $J();
  function IrQ(A) {
    return QrQ.operate(function (B, Q) {
      GrQ.innerFrom(A).subscribe(ZrQ.createOperatorSubscriber(Q, function () {
        return Q.complete();
      }, YrQ.noop));
      if (!Q.closed) {
        B.subscribe(Q);
      }
    });
  }
  q4A.takeUntil = IrQ;
}