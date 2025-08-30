$QA => {
  Object.defineProperty($QA, "__esModule", {
    value: true
  });
  $QA.every = undefined;
  var uiQ = IB();
  var miQ = WQ();
  function diQ(A, B) {
    return uiQ.operate(function (Q, Z) {
      var G = 0;
      Q.subscribe(miQ.createOperatorSubscriber(Z, function (Y) {
        if (!A.call(B, Y, G++, Q)) {
          Z.next(false);
          Z.complete();
        }
      }, function () {
        Z.next(true);
        Z.complete();
      }));
    });
  }
  $QA.every = diQ;
}