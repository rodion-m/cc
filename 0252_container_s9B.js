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