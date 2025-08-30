hn0 => {
  Object.defineProperty(hn0, "__esModule", {
    value: true
  });
  var rV1 = j9();
  var YPQ = EA();
  var IPQ = wB1();
  var xn0 = qp1();
  var vn0 = "OnUncaughtException";
  var WPQ = (A = {}) => {
    let B = {
      exitEvenIfOtherHandlersAreRegistered: true,
      ...A
    };
    return {
      name: vn0,
      setupOnce() {},
      setup(Q) {
        global.process.on("uncaughtException", fn0(Q, B));
      }
    };
  };
  var bn0 = rV1.defineIntegration(WPQ);
  var JPQ = rV1.convertIntegrationFnToClass(vn0, bn0);
  function fn0(A, B) {
    let Z = false;
    let G = false;
    let Y = false;
    let I;
    let W = A.getOptions();
    return Object.assign(J => {
      let X = xn0.logAndExitProcess;
      if (B.onFatalError) {
        X = B.onFatalError;
      } else if (W.onFatalError) {
        X = W.onFatalError;
      }
      let V = global.process.listeners("uncaughtException").reduce((H, z) => {
        if (z.name === "domainUncaughtExceptionClear" || z.tag && z.tag === "sentry_tracingErrorCallback" || z._errorHandler) {
          return H;
        } else {
          return H + 1;
        }
      }, 0) === 0;
      let K = B.exitEvenIfOtherHandlersAreRegistered || V;
      if (!Z) {
        I = J;
        Z = true;
        if (rV1.getClient() === A) {
          rV1.captureException(J, {
            originalException: J,
            captureContext: {
              level: "fatal"
            },
            mechanism: {
              handled: false,
              type: "onuncaughtexception"
            }
          });
        }
        if (!Y && K) {
          Y = true;
          X(J);
        }
      } else if (K) {
        if (Y) {
          if (IPQ.DEBUG_BUILD) {
            YPQ.logger.warn("uncaught exception after calling fatal error shutdown callback - this is bad! forcing shutdown");
          }
          xn0.logAndExitProcess(J);
        } else if (!G) {
          G = true;
          setTimeout(() => {
            if (!Y) {
              Y = true;
              X(I, J);
            }
          }, 2000);
        }
      }
    }, {
      _errorHandler: true
    });
  }
  hn0.OnUncaughtException = JPQ;
  hn0.makeErrorHandler = fn0;
  hn0.onUncaughtExceptionIntegration = bn0;
}