(Fa0, Va0) => {
  var {
    _optionalChain: zSQ,
    _optionalChainDelete: Wa0
  } = EA();
  Object.defineProperty(Fa0, "__esModule", {
    value: true
  });
  var DSQ = X1("url");
  var CR = j9();
  var GK1 = EA();
  var Op1 = Tf();
  var CSQ = Ia0();
  var USQ = 50;
  var ESQ = 5000;
  function Rp1(A, ...B) {
    GK1.logger.log(`[ANR] ${A}`, ...B);
  }
  function $SQ() {
    return GK1.GLOBAL_OBJ;
  }
  function wSQ() {
    let A = CR.getGlobalScope().getScopeData();
    CR.mergeScopeData(A, CR.getIsolationScope().getScopeData());
    CR.mergeScopeData(A, CR.getCurrentScope().getScopeData());
    A.attachments = [];
    A.eventProcessors = [];
    return A;
  }
  function qSQ() {
    return GK1.dynamicRequire(Va0, "worker_threads");
  }
  async function NSQ(A) {
    let B = {
      message: "ANR"
    };
    let Q = {};
    for (let Z of A.getEventProcessors()) {
      if (B === null) {
        break;
      }
      B = await Z(B, Q);
    }
    return zSQ([B, "optionalAccess", Z => Z.contexts]) || {};
  }
  var Ja0 = "Anr";
  var LSQ = (A = {}) => {
    if (Op1.NODE_VERSION.major < 16 || Op1.NODE_VERSION.major === 16 && Op1.NODE_VERSION.minor < 17) {
      throw new Error("ANR detection requires Node 16.17.0 or later");
    }
    let B;
    let Q;
    let Z = $SQ();
    Z.__SENTRY_GET_SCOPES__ = wSQ;
    return {
      name: Ja0,
      setupOnce() {},
      startWorker: () => {
        if (B) {
          return;
        }
        if (Q) {
          B = OSQ(Q, A);
        }
      },
      stopWorker: () => {
        if (B) {
          B.then(G => {
            G();
            B = undefined;
          });
        }
      },
      setup(G) {
        Q = G;
        setImmediate(() => this.startWorker());
      }
    };
  };
  var Xa0 = CR.defineIntegration(LSQ);
  var MSQ = CR.convertIntegrationFnToClass(Ja0, Xa0);
  async function OSQ(A, B) {
    let Q = A.getDsn();
    if (!Q) {
      return () => {};
    }
    let Z = await NSQ(A);
    Wa0([Z, "access", F => F.app, "optionalAccess", F => delete F.app_memory]);
    Wa0([Z, "access", F => F.device, "optionalAccess", F => delete F.free_memory]);
    let G = A.getOptions();
    let Y = A.getSdkMetadata() || {};
    if (Y.sdk) {
      Y.sdk.integrations = G.integrations.map(F => F.name);
    }
    let I = {
      debug: GK1.logger.isEnabled(),
      dsn: Q,
      environment: G.environment || "production",
      release: G.release,
      dist: G.dist,
      sdkMetadata: Y,
      appRootPath: B.appRootPath,
      pollInterval: B.pollInterval || USQ,
      anrThreshold: B.anrThreshold || ESQ,
      captureStackTrace: !!B.captureStackTrace,
      staticTags: B.staticTags || {},
      contexts: Z
    };
    if (I.captureStackTrace) {
      let F = X1("inspector");
      if (!F.url()) {
        F.open(0);
      }
    }
    let {
      Worker: W
    } = qSQ();
    let J = new W(new DSQ.URL(`data:application/javascript;base64,${CSQ.base64WorkerScript}`), {
      workerData: I
    });
    process.on("exit", () => {
      J.terminate();
    });
    let X = setInterval(() => {
      try {
        let F = CR.getCurrentScope().getSession();
        let V = F ? {
          ...F,
          toJSON: undefined
        } : undefined;
        J.postMessage({
          session: V
        });
      } catch (F) {}
    }, I.pollInterval);
    X.unref();
    J.on("message", F => {
      if (F === "session-ended") {
        Rp1("ANR event sent from ANR worker. Clearing session in this thread.");
        CR.getCurrentScope().setSession(undefined);
      }
    });
    J.once("error", F => {
      clearInterval(X);
      Rp1("ANR worker error", F);
    });
    J.once("exit", F => {
      clearInterval(X);
      Rp1("ANR worker exit", F);
    });
    J.unref();
    return () => {
      J.terminate();
      clearInterval(X);
    };
  }
  Fa0.Anr = MSQ;
  Fa0.anrIntegration = Xa0;
}