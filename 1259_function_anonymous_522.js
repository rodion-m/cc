h9A => {
  Object.defineProperty(h9A, "__esModule", {
    value: true
  });
  h9A.sample = undefined;
  var AsQ = J4();
  var BsQ = IB();
  var QsQ = $J();
  var f9A = WQ();
  function ZsQ(A) {
    return BsQ.operate(function (B, Q) {
      var Z = false;
      var G = null;
      B.subscribe(f9A.createOperatorSubscriber(Q, function (Y) {
        Z = true;
        G = Y;
      }));
      AsQ.innerFrom(A).subscribe(f9A.createOperatorSubscriber(Q, function () {
        if (Z) {
          Z = false;
          var Y = G;
          G = null;
          Q.next(Y);
        }
      }, QsQ.noop));
    });
  }
  h9A.sample = ZsQ;
}