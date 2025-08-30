m4A => {
  Object.defineProperty(m4A, "__esModule", {
    value: true
  });
  m4A.window = undefined;
  var g4A = qJ();
  var xrQ = IB();
  var u4A = WQ();
  var vrQ = $J();
  var brQ = J4();
  function frQ(A) {
    return xrQ.operate(function (B, Q) {
      var Z = new g4A.Subject();
      Q.next(Z.asObservable());
      function G(Y) {
        Z.error(Y);
        Q.error(Y);
      }
      B.subscribe(u4A.createOperatorSubscriber(Q, function (Y) {
        if (Z === null || Z === undefined) {
          return undefined;
        } else {
          return Z.next(Y);
        }
      }, function () {
        Z.complete();
        Q.complete();
      }, G));
      brQ.innerFrom(A).subscribe(u4A.createOperatorSubscriber(Q, function () {
        Z.complete();
        Q.next(Z = new g4A.Subject());
      }, vrQ.noop, G));
      return function () {
        if (Z !== null && Z !== undefined) {
          Z.unsubscribe();
        }
        Z = null;
      };
    });
  }
  m4A.window = frQ;
}