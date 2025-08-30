Lu0 => {
  Object.defineProperty(Lu0, "__esModule", {
    value: true
  });
  var PIQ = oD();
  var SIQ = zF1();
  function jIQ(A, B, Q, Z) {
    let G = A();
    let Y = false;
    let I = true;
    setInterval(() => {
      let W = G.getTimeMs();
      if (Y === false && W > B + Q) {
        Y = true;
        if (I) {
          Z();
        }
      }
      if (W < B + Q) {
        Y = false;
      }
    }, 20);
    return {
      poll: () => {
        G.reset();
      },
      enabled: W => {
        I = W;
      }
    };
  }
  function yIQ(A, B, Q) {
    let Z = B ? B.replace(/^file:\/\//, "") : undefined;
    let G = A.location.columnNumber ? A.location.columnNumber + 1 : undefined;
    let Y = A.location.lineNumber ? A.location.lineNumber + 1 : undefined;
    return PIQ.dropUndefinedKeys({
      filename: Z,
      module: Q(Z),
      function: A.functionName || "?",
      colno: G,
      lineno: Y,
      in_app: Z ? SIQ.filenameIsInApp(Z) : undefined
    });
  }
  Lu0.callFrameToStackFrame = yIQ;
  Lu0.watchdogTimer = jIQ;
}