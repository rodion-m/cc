pu0 => {
  Object.defineProperty(pu0, "__esModule", {
    value: true
  });
  var bF1 = EA();
  var PFQ = pY();
  function lu0() {
    return bF1.getGlobalSingleton("globalEventProcessors", () => []);
  }
  function SFQ(A) {
    lu0().push(A);
  }
  function pc1(A, B, Q, Z = 0) {
    return new bF1.SyncPromise((G, Y) => {
      let I = A[Z];
      if (B === null || typeof I !== "function") {
        G(B);
      } else {
        let W = I({
          ...B
        }, Q);
        if (PFQ.DEBUG_BUILD && I.id && W === null) {
          bF1.logger.log(`Event processor "${I.id}" dropped event`);
        }
        if (bF1.isThenable(W)) {
          W.then(J => pc1(A, J, Q, Z + 1).then(G)).then(null, Y);
        } else {
          pc1(A, W, Q, Z + 1).then(G).then(null, Y);
        }
      }
    });
  }
  pu0.addGlobalEventProcessor = SFQ;
  pu0.getGlobalEventProcessors = lu0;
  pu0.notifyEventProcessors = pc1;
}