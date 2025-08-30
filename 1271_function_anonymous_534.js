K4A => {
  Object.defineProperty(K4A, "__esModule", {
    value: true
  });
  K4A.switchMap = undefined;
  var psQ = J4();
  var isQ = IB();
  var V4A = WQ();
  function nsQ(A, B) {
    return isQ.operate(function (Q, Z) {
      var G = null;
      var Y = 0;
      var I = false;
      function W() {
        return I && !G && Z.complete();
      }
      Q.subscribe(V4A.createOperatorSubscriber(Z, function (J) {
        if (G !== null && G !== undefined) {
          G.unsubscribe();
        }
        var X = 0;
        var F = Y++;
        psQ.innerFrom(A(J, F)).subscribe(G = V4A.createOperatorSubscriber(Z, function (V) {
          return Z.next(B ? B(J, V, F, X++) : V);
        }, function () {
          G = null;
          W();
        }));
      }, function () {
        I = true;
        W();
      }));
    });
  }
  K4A.switchMap = nsQ;
}