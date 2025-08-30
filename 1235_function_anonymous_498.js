lQA => {
  Object.defineProperty(lQA, "__esModule", {
    value: true
  });
  lQA.isEmpty = undefined;
  var $nQ = IB();
  var wnQ = WQ();
  function qnQ() {
    return $nQ.operate(function (A, B) {
      A.subscribe(wnQ.createOperatorSubscriber(B, function () {
        B.next(false);
        B.complete();
      }, function () {
        B.next(true);
        B.complete();
      }));
    });
  }
  lQA.isEmpty = qnQ;
}