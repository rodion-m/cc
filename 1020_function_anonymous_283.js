_n0 => {
  Object.defineProperty(_n0, "__esModule", {
    value: true
  });
  var BPQ = j9();
  var sV1 = EA();
  var wp1 = wB1();
  var QPQ = 2000;
  function ZPQ(A) {
    sV1.consoleSandbox(() => {
      console.error(A);
    });
    let B = BPQ.getClient();
    if (B === undefined) {
      if (wp1.DEBUG_BUILD) {
        sV1.logger.warn("No NodeClient was defined, we are exiting the process now.");
      }
      global.process.exit(1);
    }
    let Q = B.getOptions();
    let Z = Q && Q.shutdownTimeout && Q.shutdownTimeout > 0 && Q.shutdownTimeout || QPQ;
    B.close(Z).then(G => {
      if (!G) {
        if (wp1.DEBUG_BUILD) {
          sV1.logger.warn("We reached the timeout for emptying the request buffer, still exiting now!");
        }
      }
      global.process.exit(1);
    }, G => {
      if (wp1.DEBUG_BUILD) {
        sV1.logger.error(G);
      }
    });
  }
  _n0.logAndExitProcess = ZPQ;
}