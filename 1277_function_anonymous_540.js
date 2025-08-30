O4A => {
  Object.defineProperty(O4A, "__esModule", {
    value: true
  });
  O4A.tap = undefined;
  var FrQ = g8();
  var VrQ = IB();
  var KrQ = WQ();
  var HrQ = wJ();
  function zrQ(A, B, Q) {
    var Z = FrQ.isFunction(A) || B || Q ? {
      next: A,
      error: B,
      complete: Q
    } : A;
    if (Z) {
      return VrQ.operate(function (G, Y) {
        var I;
        if ((I = Z.subscribe) !== null && I !== undefined) {
          I.call(Z);
        }
        var W = true;
        G.subscribe(KrQ.createOperatorSubscriber(Y, function (J) {
          var X;
          if ((X = Z.next) !== null && X !== undefined) {
            X.call(Z, J);
          }
          Y.next(J);
        }, function () {
          var J;
          W = false;
          if ((J = Z.complete) !== null && J !== undefined) {
            J.call(Z);
          }
          Y.complete();
        }, function (J) {
          var X;
          W = false;
          if ((X = Z.error) !== null && X !== undefined) {
            X.call(Z, J);
          }
          Y.error(J);
        }, function () {
          var J;
          var X;
          if (W) {
            if ((J = Z.unsubscribe) !== null && J !== undefined) {
              J.call(Z);
            }
          }
          if ((X = Z.finalize) !== null && X !== undefined) {
            X.call(Z);
          }
        }));
      });
    } else {
      return HrQ.identity;
    }
  }
  O4A.tap = zrQ;
}