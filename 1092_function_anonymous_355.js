fe0 => {
  Object.defineProperty(fe0, "__esModule", {
    value: true
  });
  fe0.animationFrames = undefined;
  var tfQ = Y7();
  var efQ = ke0();
  var ve0 = fi1();
  function AhQ(A) {
    if (A) {
      return be0(A);
    } else {
      return BhQ;
    }
  }
  fe0.animationFrames = AhQ;
  function be0(A) {
    return new tfQ.Observable(function (B) {
      var Q = A || efQ.performanceTimestampProvider;
      var Z = Q.now();
      var G = 0;
      function Y() {
        if (!B.closed) {
          G = ve0.animationFrameProvider.requestAnimationFrame(function (I) {
            G = 0;
            var W = Q.now();
            B.next({
              timestamp: A ? W : I,
              elapsed: W - Z
            });
            Y();
          });
        }
      }
      Y();
      return function () {
        if (G) {
          ve0.animationFrameProvider.cancelAnimationFrame(G);
        }
      };
    });
  }
  var BhQ = be0();
}