I4A => {
  Object.defineProperty(I4A, "__esModule", {
    value: true
  });
  I4A.skipWhile = undefined;
  var gsQ = IB();
  var usQ = WQ();
  function msQ(A) {
    return gsQ.operate(function (B, Q) {
      var Z = false;
      var G = 0;
      B.subscribe(usQ.createOperatorSubscriber(Q, function (Y) {
        return (Z ||= !A(Y, G++)) && Q.next(Y);
      }));
    });
  }
  I4A.skipWhile = msQ;
}