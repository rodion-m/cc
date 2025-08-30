K9A => {
  Object.defineProperty(K9A, "__esModule", {
    value: true
  });
  K9A.pairwise = undefined;
  var KaQ = IB();
  var HaQ = WQ();
  function zaQ() {
    return KaQ.operate(function (A, B) {
      var Q;
      var Z = false;
      A.subscribe(HaQ.createOperatorSubscriber(B, function (G) {
        var Y = Q;
        Q = G;
        if (Z) {
          B.next([Y, G]);
        }
        Z = true;
      }));
    });
  }
  K9A.pairwise = zaQ;
}