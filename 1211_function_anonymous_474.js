cBA => {
  Object.defineProperty(cBA, "__esModule", {
    value: true
  });
  cBA.debounceTime = undefined;
  var hpQ = LK();
  var gpQ = IB();
  var upQ = WQ();
  function mpQ(A, B = hpQ.asyncScheduler) {
    return gpQ.operate(function (Q, Z) {
      var G = null;
      var Y = null;
      var I = null;
      function W() {
        if (G) {
          G.unsubscribe();
          G = null;
          var X = Y;
          Y = null;
          Z.next(X);
        }
      }
      function J() {
        var X = I + A;
        var F = B.now();
        if (F < X) {
          G = this.schedule(undefined, X - F);
          Z.add(G);
          return;
        }
        W();
      }
      Q.subscribe(upQ.createOperatorSubscriber(Z, function (X) {
        Y = X;
        I = B.now();
        if (!G) {
          G = B.schedule(J, A);
          Z.add(G);
        }
      }, function () {
        W();
        Z.complete();
      }, undefined, function () {
        Y = G = null;
      }));
    });
  }
  cBA.debounceTime = mpQ;
}