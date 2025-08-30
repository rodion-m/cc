Oc0 => {
  Object.defineProperty(Oc0, "__esModule", {
    value: true
  });
  var lUQ = EA();
  var pUQ = eD();
  var Nc0 = JR();
  var wc0;
  var Lc0 = "FunctionToString";
  var qc0 = new WeakMap();
  var iUQ = () => {
    return {
      name: Lc0,
      setupOnce() {
        wc0 = Function.prototype.toString;
        try {
          Function.prototype.toString = function (...A) {
            let B = lUQ.getOriginalFunction(this);
            let Q = qc0.has(pUQ.getClient()) && B !== undefined ? B : this;
            return wc0.apply(Q, A);
          };
        } catch (A) {}
      },
      setup(A) {
        qc0.set(A, true);
      }
    };
  };
  var Mc0 = Nc0.defineIntegration(iUQ);
  var nUQ = Nc0.convertIntegrationFnToClass(Lc0, Mc0);
  Oc0.FunctionToString = nUQ;
  Oc0.functionToStringIntegration = Mc0;
}