class $V1 {
    static __initStatic() {
      this.id = "Express";
    }
    constructor(A = {}) {
      this.name = $V1.id;
      this._router = A.router || A.app;
      this._methods = (Array.isArray(A.methods) ? A.methods : []).concat("use");
    }
    setupOnce(A, B) {
      if (!this._router) {
        if (EV1.DEBUG_BUILD) {
          $K.logger.error("ExpressIntegration is missing an Express instance");
        }
        return;
      }
      if (IqQ.shouldDisableAutoInstrumentation(B)) {
        if (EV1.DEBUG_BUILD) {
          $K.logger.log("Express Integration is skipped because of instrumenter configuration.");
        }
        return;
      }
      XqQ(this._router, this._methods);
      FqQ(this._router);
    }
  }