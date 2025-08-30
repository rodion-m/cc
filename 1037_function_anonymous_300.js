ba0 => {
  Object.defineProperty(ba0, "__esModule", {
    value: true
  });
  var xf = j9();
  var vf = EA();
  var xa0 = "CaptureConsole";
  var ujQ = (A = {}) => {
    let B = A.levels || vf.CONSOLE_LEVELS;
    return {
      name: xa0,
      setupOnce() {},
      setup(Q) {
        if (!("console" in vf.GLOBAL_OBJ)) {
          return;
        }
        vf.addConsoleInstrumentationHandler(({
          args: Z,
          level: G
        }) => {
          if (xf.getClient() !== Q || !B.includes(G)) {
            return;
          }
          djQ(Z, G);
        });
      }
    };
  };
  var va0 = xf.defineIntegration(ujQ);
  var mjQ = xf.convertIntegrationFnToClass(xa0, va0);
  function djQ(A, B) {
    let Q = {
      level: vf.severityLevelFromString(B),
      extra: {
        arguments: A
      }
    };
    xf.withScope(Z => {
      Z.addEventProcessor(I => {
        I.logger = "console";
        vf.addExceptionMechanism(I, {
          handled: false,
          type: "console"
        });
        return I;
      });
      if (B === "assert" && A[0] === false) {
        let I = `Assertion failed: ${vf.safeJoin(A.slice(1), " ") || "console.assert"}`;
        Z.setExtra("arguments", A.slice(1));
        xf.captureMessage(I, Q);
        return;
      }
      let G = A.find(I => I instanceof Error);
      if (B === "error" && G) {
        xf.captureException(G, Q);
        return;
      }
      let Y = vf.safeJoin(A, " ");
      xf.captureMessage(Y, Q);
    });
  }
  ba0.CaptureConsole = mjQ;
  ba0.captureConsoleIntegration = va0;
}