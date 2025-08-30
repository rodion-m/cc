r4A => {
  Object.defineProperty(r4A, "__esModule", {
    value: true
  });
  r4A.windowWhen = undefined;
  var QoQ = qJ();
  var ZoQ = IB();
  var s4A = WQ();
  var GoQ = J4();
  function YoQ(A) {
    return ZoQ.operate(function (B, Q) {
      var Z;
      var G;
      function Y(W) {
        Z.error(W);
        Q.error(W);
      }
      function I() {
        if (G !== null && G !== undefined) {
          G.unsubscribe();
        }
        if (Z !== null && Z !== undefined) {
          Z.complete();
        }
        Z = new QoQ.Subject();
        Q.next(Z.asObservable());
        var W;
        try {
          W = GoQ.innerFrom(A());
        } catch (J) {
          Y(J);
          return;
        }
        W.subscribe(G = s4A.createOperatorSubscriber(Q, I, I, Y));
      }
      I();
      B.subscribe(s4A.createOperatorSubscriber(Q, function (W) {
        return Z.next(W);
      }, function () {
        Z.complete();
        Q.complete();
      }, Y, function () {
        if (G !== null && G !== undefined) {
          G.unsubscribe();
        }
        Z = null;
      }));
    });
  }
  r4A.windowWhen = YoQ;
}