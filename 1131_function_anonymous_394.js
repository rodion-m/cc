V0A => {
  Object.defineProperty(V0A, "__esModule", {
    value: true
  });
  V0A.subscribeOn = undefined;
  var BuQ = IB();
  function QuQ(A, B = 0) {
    return BuQ.operate(function (Q, Z) {
      Z.add(A.schedule(function () {
        return Q.subscribe(Z);
      }, B));
    });
  }
  V0A.subscribeOn = QuQ;
}