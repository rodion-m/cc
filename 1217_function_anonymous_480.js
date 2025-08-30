ZQA => {
  Object.defineProperty(ZQA, "__esModule", {
    value: true
  });
  ZQA.delay = undefined;
  var IiQ = LK();
  var WiQ = eK1();
  var JiQ = By();
  function XiQ(A, B = IiQ.asyncScheduler) {
    var Q = JiQ.timer(A, B);
    return WiQ.delayWhen(function () {
      return Q;
    });
  }
  ZQA.delay = XiQ;
}