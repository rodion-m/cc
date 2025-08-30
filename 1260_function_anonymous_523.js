u9A => {
  Object.defineProperty(u9A, "__esModule", {
    value: true
  });
  u9A.sampleTime = undefined;
  var GsQ = LK();
  var YsQ = IH1();
  var IsQ = zn1();
  function WsQ(A, B = GsQ.asyncScheduler) {
    return YsQ.sample(IsQ.interval(A, B));
  }
  u9A.sampleTime = WsQ;
}