G4B => {
  Object.defineProperty(G4B, "__esModule", {
    value: true
  });
  G4B.DiagAPI = undefined;
  var ff6 = t9B();
  var hf6 = Q4B();
  var Z4B = __1();
  var x_1 = $m();
  var gf6 = "diag";
  class nC0 {
    constructor() {
      function A(Z) {
        return function (...G) {
          let Y = x_1.getGlobal("diag");
          if (!Y) {
            return;
          }
          return Y[Z](...G);
        };
      }
      let B = this;
      let Q = (Z, G = {
        logLevel: Z4B.DiagLogLevel.INFO
      }) => {
        if (Z === B) {
          let F = new Error("Cannot use diag as the logger for itself. Please use a DiagLogger implementation like ConsoleDiagLogger or a custom implementation");
          B.error(F.stack ?? F.message);
          return false;
        }
        if (typeof G === "number") {
          G = {
            logLevel: G
          };
        }
        let J = x_1.getGlobal("diag");
        let X = hf6.createLogLevelDiagLogger(G.logLevel ?? Z4B.DiagLogLevel.INFO, Z);
        if (J && !G.suppressOverrideMessage) {
          let F = new Error().stack ?? "<failed to generate stacktrace>";
          J.warn(`Current logger will be overwritten from ${F}`);
          X.warn(`Current logger will overwrite one already registered from ${F}`);
        }
        return x_1.registerGlobal("diag", X, B, true);
      };
      B.setLogger = Q;
      B.disable = () => {
        x_1.unregisterGlobal(gf6, B);
      };
      B.createComponentLogger = Z => {
        return new ff6.DiagComponentLogger(Z);
      };
      B.verbose = A("verbose");
      B.debug = A("debug");
      B.info = A("info");
      B.warn = A("warn");
      B.error = A("error");
    }
    static instance() {
      if (!this._instance) {
        this._instance = new nC0();
      }
      return this._instance;
    }
  }
  G4B.DiagAPI = nC0;
}