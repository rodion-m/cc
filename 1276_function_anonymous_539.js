L4A => {
  Object.defineProperty(L4A, "__esModule", {
    value: true
  });
  L4A.takeWhile = undefined;
  var WrQ = IB();
  var JrQ = WQ();
  function XrQ(A, B = false) {
    return WrQ.operate(function (Q, Z) {
      var G = 0;
      Q.subscribe(JrQ.createOperatorSubscriber(Z, function (Y) {
        var I = A(Y, G++);
        if (I || B) {
          Z.next(Y);
        }
        if (!I) {
          Z.complete();
        }
      }));
    });
  }
  L4A.takeWhile = XrQ;
}