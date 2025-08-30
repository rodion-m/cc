class jf {
    static __initStatic() {
      this.id = "Http";
    }
    __init() {
      this.name = jf.id;
    }
    constructor(A = {}) {
      jf.prototype.__init.call(this);
      this._breadcrumbs = typeof A.breadcrumbs === "undefined" ? true : A.breadcrumbs;
      this._tracing = !A.tracing ? undefined : A.tracing === true ? {} : A.tracing;
    }
    setupOnce(A, B) {
      let Q = ol([B, "call", J => J(), "access", J => J.getClient, "call", J => J(), "optionalAccess", J => J.getOptions, "call", J => J()]);
      let Z = zn0(this._tracing, Q);
      if (!this._breadcrumbs && !Z) {
        return;
      }
      if (Q && Q.instrumenter !== "sentry") {
        if (Dp1.DEBUG_BUILD) {
          Qz.logger.log("HTTP Integration is skipped because of instrumenter configuration.");
        }
        return;
      }
      let G = Dn0(Z, this._tracing, Q);
      let Y = ol([Q, "optionalAccess", J => J.tracePropagationTargets]) || ol([this, "access", J => J._tracing, "optionalAccess", J => J.tracePropagationTargets]);
      let I = X1("http");
      let W = Hn0(I, this._breadcrumbs, G, Y);
      Qz.fill(I, "get", W);
      Qz.fill(I, "request", W);
      if ($TQ.NODE_VERSION.major > 8) {
        let J = X1("https");
        let X = Hn0(J, this._breadcrumbs, G, Y);
        Qz.fill(J, "get", X);
        Qz.fill(J, "request", X);
      }
    }
  }