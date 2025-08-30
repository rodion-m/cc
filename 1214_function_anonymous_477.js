sBA => {
  Object.defineProperty(sBA, "__esModule", {
    value: true
  });
  sBA.ignoreElements = undefined;
  var spQ = IB();
  var rpQ = WQ();
  var opQ = $J();
  function tpQ() {
    return spQ.operate(function (A, B) {
      A.subscribe(rpQ.createOperatorSubscriber(B, opQ.noop));
    });
  }
  sBA.ignoreElements = tpQ;
}