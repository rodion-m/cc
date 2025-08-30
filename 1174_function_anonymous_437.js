z2A => {
  Object.defineProperty(z2A, "__esModule", {
    value: true
  });
  z2A.merge = undefined;
  var XcQ = yp();
  var FcQ = J4();
  var VcQ = K$();
  var H2A = MK();
  var KcQ = wR();
  function HcQ() {
    var A = [];
    for (var B = 0; B < arguments.length; B++) {
      A[B] = arguments[B];
    }
    var Q = H2A.popScheduler(A);
    var Z = H2A.popNumber(A, Infinity);
    var G = A;
    if (!G.length) {
      return VcQ.EMPTY;
    } else if (G.length === 1) {
      return FcQ.innerFrom(G[0]);
    } else {
      return XcQ.mergeAll(Z)(KcQ.from(G, Q));
    }
  }
  z2A.merge = HcQ;
}