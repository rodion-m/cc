_4A => {
  Object.defineProperty(_4A, "__esModule", {
    value: true
  });
  _4A.TimeInterval = _4A.timeInterval = undefined;
  var NrQ = LK();
  var LrQ = IB();
  var MrQ = WQ();
  function OrQ(A = NrQ.asyncScheduler) {
    return LrQ.operate(function (B, Q) {
      var Z = A.now();
      B.subscribe(MrQ.createOperatorSubscriber(Q, function (G) {
        var Y = A.now();
        var I = Y - Z;
        Z = Y;
        Q.next(new k4A(G, I));
      }));
    });
  }
  _4A.timeInterval = OrQ;
  var k4A = function () {
    function A(B, Q) {
      this.value = B;
      this.interval = Q;
    }
    return A;
  }();
  _4A.TimeInterval = k4A;
}