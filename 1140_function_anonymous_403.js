v0A => {
  Object.defineProperty(v0A, "__esModule", {
    value: true
  });
  v0A.of = undefined;
  var guQ = MK();
  var uuQ = wR();
  function muQ() {
    var A = [];
    for (var B = 0; B < arguments.length; B++) {
      A[B] = arguments[B];
    }
    var Q = guQ.popScheduler(A);
    return uuQ.from(A, Q);
  }
  v0A.of = muQ;
}