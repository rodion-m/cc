C0A => {
  Object.defineProperty(C0A, "__esModule", {
    value: true
  });
  C0A.schedulePromise = undefined;
  var WuQ = J4();
  var JuQ = Sp();
  var XuQ = jp();
  function FuQ(A, B) {
    return WuQ.innerFrom(A).pipe(XuQ.subscribeOn(B), JuQ.observeOn(B));
  }
  C0A.schedulePromise = FuQ;
}