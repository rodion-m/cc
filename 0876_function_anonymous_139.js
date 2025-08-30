(Hg0, PF1) => {
  Object.defineProperty(Hg0, "__esModule", {
    value: true
  });
  var bZQ = $c1();
  function fZQ() {
    return !bZQ.isBrowserBundle() && Object.prototype.toString.call(typeof process !== "undefined" ? process : 0) === "[object process]";
  }
  function TF1(A, B) {
    return A.require(B);
  }
  function hZQ(A) {
    let B;
    try {
      B = TF1(PF1, A);
    } catch (Q) {}
    try {
      let {
        cwd: Q
      } = TF1(PF1, "process");
      B = TF1(PF1, `${Q()}/node_modules/${A}`);
    } catch (Q) {}
    return B;
  }
  Hg0.dynamicRequire = TF1;
  Hg0.isNodeEnv = fZQ;
  Hg0.loadModule = hZQ;
}