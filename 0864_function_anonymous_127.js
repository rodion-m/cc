gh0 => {
  Object.defineProperty(gh0, "__esModule", {
    value: true
  });
  var rd1 = Y$();
  var t7Q = oD();
  var CF1 = bX();
  var od1 = ZR();
  function e7Q(A) {
    od1.addHandler("console", A);
    od1.maybeInstrument("console", A3Q);
  }
  function A3Q() {
    if (!("console" in CF1.GLOBAL_OBJ)) {
      return;
    }
    rd1.CONSOLE_LEVELS.forEach(function (A) {
      if (!(A in CF1.GLOBAL_OBJ.console)) {
        return;
      }
      t7Q.fill(CF1.GLOBAL_OBJ.console, A, function (B) {
        rd1.originalConsoleMethods[A] = B;
        return function (...Q) {
          let Z = {
            args: Q,
            level: A
          };
          od1.triggerHandlers("console", Z);
          let G = rd1.originalConsoleMethods[A];
          if (G) {
            G.apply(CF1.GLOBAL_OBJ.console, Q);
          }
        };
      });
    });
  }
  gh0.addConsoleInstrumentationHandler = e7Q;
}