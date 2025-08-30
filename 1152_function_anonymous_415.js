KAA => {
  Object.defineProperty(KAA, "__esModule", {
    value: true
  });
  KAA.map = undefined;
  var $mQ = IB();
  var wmQ = WQ();
  function qmQ(A, B) {
    return $mQ.operate(function (Q, Z) {
      var G = 0;
      Q.subscribe(wmQ.createOperatorSubscriber(Z, function (Y) {
        Z.next(A.call(B, Y, G++));
      }));
    });
  }
  KAA.map = qmQ;
}