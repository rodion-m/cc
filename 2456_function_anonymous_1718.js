r9B => {
  Object.defineProperty(r9B, "__esModule", {
    value: true
  });
  r9B.DiagComponentLogger = undefined;
  var xf6 = $m();
  class s9B {
    constructor(A) {
      this._namespace = A.namespace || "DiagComponentLogger";
    }
    debug(...A) {
      return XG1("debug", this._namespace, A);
    }
    error(...A) {
      return XG1("error", this._namespace, A);
    }
    info(...A) {
      return XG1("info", this._namespace, A);
    }
    warn(...A) {
      return XG1("warn", this._namespace, A);
    }
    verbose(...A) {
      return XG1("verbose", this._namespace, A);
    }
  }
  r9B.DiagComponentLogger = s9B;
  function XG1(A, B, Q) {
    let Z = xf6.getGlobal("diag");
    if (!Z) {
      return;
    }
    Q.unshift(B);
    return Z[A](...Q);
  }
}