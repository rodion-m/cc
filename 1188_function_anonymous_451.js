t2A => {
  Object.defineProperty(t2A, "__esModule", {
    value: true
  });
  t2A.auditTime = undefined;
  var QlQ = LK();
  var ZlQ = nK1();
  var GlQ = By();
  function YlQ(A, B = QlQ.asyncScheduler) {
    return ZlQ.audit(function () {
      return GlQ.timer(A, B);
    });
  }
  t2A.auditTime = YlQ;
}