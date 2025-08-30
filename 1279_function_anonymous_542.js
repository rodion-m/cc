j4A => {
  Object.defineProperty(j4A, "__esModule", {
    value: true
  });
  j4A.throttleTime = undefined;
  var ErQ = LK();
  var $rQ = JH1();
  var wrQ = By();
  function qrQ(A, B = ErQ.asyncScheduler, Q) {
    var Z = wrQ.timer(A, B);
    return $rQ.throttle(function () {
      return Z;
    }, Q);
  }
  j4A.throttleTime = qrQ;
}