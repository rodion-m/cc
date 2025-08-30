B4A => {
  Object.defineProperty(B4A, "__esModule", {
    value: true
  });
  B4A.skipLast = undefined;
  var ysQ = wJ();
  var ksQ = IB();
  var _sQ = WQ();
  function xsQ(A) {
    if (A <= 0) {
      return ysQ.identity;
    } else {
      return ksQ.operate(function (B, Q) {
        var Z = new Array(A);
        var G = 0;
        B.subscribe(_sQ.createOperatorSubscriber(Q, function (Y) {
          var I = G++;
          if (I < A) {
            Z[I] = Y;
          } else {
            var W = I % A;
            var J = Z[W];
            Z[W] = Y;
            Q.next(J);
          }
        }));
        return function () {
          Z = null;
        };
      });
    }
  }
  B4A.skipLast = xsQ;
}