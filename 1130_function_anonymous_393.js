X0A => {
  Object.defineProperty(X0A, "__esModule", {
    value: true
  });
  X0A.observeOn = undefined;
  var Bn1 = $R();
  var tgQ = IB();
  var egQ = WQ();
  function AuQ(A, B = 0) {
    return tgQ.operate(function (Q, Z) {
      Q.subscribe(egQ.createOperatorSubscriber(Z, function (G) {
        return Bn1.executeSchedule(Z, A, function () {
          return Z.next(G);
        }, B);
      }, function () {
        return Bn1.executeSchedule(Z, A, function () {
          return Z.complete();
        }, B);
      }, function (G) {
        return Bn1.executeSchedule(Z, A, function () {
          return Z.error(G);
        }, B);
      }));
    });
  }
  X0A.observeOn = AuQ;
}