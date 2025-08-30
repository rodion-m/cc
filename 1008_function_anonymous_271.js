gi0 => {
  var {
    _optionalChain: ERQ
  } = EA();
  Object.defineProperty(gi0, "__esModule", {
    value: true
  });
  var Vp1 = j9();
  var $RQ = X1("async_hooks");
  var hV1;
  function wRQ() {
    if (!hV1) {
      hV1 = new $RQ.AsyncLocalStorage();
    }
    function A() {
      return hV1.getStore();
    }
    function B(Z) {
      let G = {};
      Vp1.ensureHubOnCarrier(G, Z);
      return Vp1.getHubFromCarrier(G);
    }
    function Q(Z, G) {
      let Y = A();
      if (Y && ERQ([G, "optionalAccess", W => W.reuseExisting])) {
        return Z();
      }
      let I = B(Y);
      return hV1.run(I, () => {
        return Z();
      });
    }
    Vp1.setAsyncContextStrategy({
      getCurrentHub: A,
      runWithAsyncContext: Q
    });
  }
  gi0.setHooksAsyncContextStrategy = wRQ;
}