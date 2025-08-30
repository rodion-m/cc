V2A => {
  Object.defineProperty(V2A, "__esModule", {
    value: true
  });
  V2A.interval = undefined;
  var IcQ = LK();
  var WcQ = By();
  function JcQ(A = 0, B = IcQ.asyncScheduler) {
    if (A < 0) {
      A = 0;
    }
    return WcQ.timer(A, A, B);
  }
  V2A.interval = JcQ;
}