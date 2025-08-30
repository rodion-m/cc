cn0 => {
  Object.defineProperty(cn0, "__esModule", {
    value: true
  });
  var tV1 = j9();
  var gn0 = EA();
  var KPQ = qp1();
  var un0 = "OnUnhandledRejection";
  var HPQ = (A = {}) => {
    let B = A.mode || "warn";
    return {
      name: un0,
      setupOnce() {},
      setup(Q) {
        global.process.on("unhandledRejection", dn0(Q, {
          mode: B
        }));
      }
    };
  };
  var mn0 = tV1.defineIntegration(HPQ);
  var zPQ = tV1.convertIntegrationFnToClass(un0, mn0);
  function dn0(A, B) {
    return function Q(Z, G) {
      if (tV1.getClient() !== A) {
        return;
      }
      tV1.captureException(Z, {
        originalException: G,
        captureContext: {
          extra: {
            unhandledPromiseRejection: true
          }
        },
        mechanism: {
          handled: false,
          type: "onunhandledrejection"
        }
      });
      DPQ(Z, B);
    };
  }
  function DPQ(A, B) {
    let Q = "This error originated either by throwing inside of an async function without a catch block, or by rejecting a promise which was not handled with .catch(). The promise rejected with the reason:";
    if (B.mode === "warn") {
      gn0.consoleSandbox(() => {
        console.warn(Q);
        console.error(A && A.stack ? A.stack : A);
      });
    } else if (B.mode === "strict") {
      gn0.consoleSandbox(() => {
        console.warn(Q);
      });
      KPQ.logAndExitProcess(A);
    }
  }
  cn0.OnUnhandledRejection = zPQ;
  cn0.makeUnhandledPromiseHandler = dn0;
  cn0.onUnhandledRejectionIntegration = mn0;
}