s9A => {
  Object.defineProperty(s9A, "__esModule", {
    value: true
  });
  s9A.shareReplay = undefined;
  var wsQ = bK1();
  var qsQ = WH1();
  function NsQ(A, B, Q) {
    var Z;
    var G;
    var Y;
    var I;
    var W = false;
    if (A && typeof A === "object") {
      Z = A.bufferSize;
      I = Z === undefined ? Infinity : Z;
      G = A.windowTime;
      B = G === undefined ? Infinity : G;
      Y = A.refCount;
      W = Y === undefined ? false : Y;
      Q = A.scheduler;
    } else {
      I = A ?? Infinity;
    }
    return qsQ.share({
      connector: function () {
        return new wsQ.ReplaySubject(I, B, Q);
      },
      resetOnError: true,
      resetOnComplete: false,
      resetOnRefCountZero: W
    });
  }
  s9A.shareReplay = NsQ;
}