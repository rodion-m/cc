(ye, ik1) => {
  var tBB = aD0();
  var eBB = sD0();
  var AQB = oBB();
  function BQB(A, B) {
    var Q = new AQB(B);
    return Q.process(A);
  }
  ye = ik1.exports = BQB;
  ye.filterXSS = BQB;
  ye.FilterXSS = AQB;
  (function () {
    for (var A in tBB) {
      ye[A] = tBB[A];
    }
    for (var B in eBB) {
      ye[B] = eBB[B];
    }
  })();
  if (typeof window !== "undefined") {
    window.filterXSS = ik1.exports;
  }
  function jv6() {
    return typeof self !== "undefined" && typeof DedicatedWorkerGlobalScope !== "undefined" && self instanceof DedicatedWorkerGlobalScope;
  }
  if (jv6()) {
    self.filterXSS = ik1.exports;
  }
}