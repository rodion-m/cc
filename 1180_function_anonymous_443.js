j2A => {
  Object.defineProperty(j2A, "__esModule", {
    value: true
  });
  j2A.filter = undefined;
  var TcQ = IB();
  var PcQ = WQ();
  function ScQ(A, B) {
    return TcQ.operate(function (Q, Z) {
      var G = 0;
      Q.subscribe(PcQ.createOperatorSubscriber(Z, function (Y) {
        return A.call(B, Y, G++) && Z.next(Y);
      }));
    });
  }
  j2A.filter = ScQ;
}