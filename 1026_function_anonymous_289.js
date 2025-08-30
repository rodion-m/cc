Za0 => {
  var {
    _optionalChain: gPQ
  } = EA();
  Object.defineProperty(Za0, "__esModule", {
    value: true
  });
  var QC = j9();
  var kf = EA();
  var uPQ = di0();
  var mPQ = Wp1();
  var dPQ = uV1();
  var cPQ = mV1();
  var lPQ = cV1();
  var pPQ = lV1();
  var iPQ = nV1();
  var nPQ = aV1();
  var aPQ = oV1();
  var sPQ = eV1();
  var rPQ = AK1();
  var oPQ = QK1();
  var tPQ = Np1();
  var ePQ = Fp1();
  var en0 = [QC.inboundFiltersIntegration(), QC.functionToStringIntegration(), QC.linkedErrorsIntegration(), QC.requestDataIntegration(), dPQ.consoleIntegration(), pPQ.httpIntegration(), oPQ.nativeNodeFetchintegration(), aPQ.onUncaughtExceptionIntegration(), sPQ.onUnhandledRejectionIntegration(), lPQ.contextLinesIntegration(), iPQ.localVariablesIntegration(), cPQ.nodeContextIntegration(), nPQ.modulesIntegration()];
  function Aa0(A) {
    let B = QC.getMainCarrier();
    let Q = gPQ([B, "access", Z => Z.__SENTRY__, "optionalAccess", Z => Z.integrations]) || [];
    return [...en0, ...Q];
  }
  function ASQ(A = {}) {
    uPQ.setNodeAsyncContextStrategy();
    if (A.defaultIntegrations === undefined) {
      A.defaultIntegrations = Aa0();
    }
    if (A.dsn === undefined && process.env.SENTRY_DSN) {
      A.dsn = process.env.SENTRY_DSN;
    }
    let B = process.env.SENTRY_TRACES_SAMPLE_RATE;
    if (A.tracesSampleRate === undefined && B) {
      let Z = parseFloat(B);
      if (isFinite(Z)) {
        A.tracesSampleRate = Z;
      }
    }
    if (A.release === undefined) {
      let Z = Ba0();
      if (Z !== undefined) {
        A.release = Z;
      } else {
        A.autoSessionTracking = false;
      }
    }
    if (A.environment === undefined && process.env.SENTRY_ENVIRONMENT) {
      A.environment = process.env.SENTRY_ENVIRONMENT;
    }
    if (A.autoSessionTracking === undefined && A.dsn !== undefined) {
      A.autoSessionTracking = true;
    }
    if (A.instrumenter === undefined) {
      A.instrumenter = "sentry";
    }
    let Q = {
      ...A,
      stackParser: kf.stackParserFromStackParserOptions(A.stackParser || Qa0),
      integrations: QC.getIntegrationsToSetup(A),
      transport: A.transport || ePQ.makeNodeTransport
    };
    QC.initAndBind(A.clientClass || mPQ.NodeClient, Q);
    if (A.autoSessionTracking) {
      QSQ();
    }
    ZSQ();
    if (A.spotlight) {
      let Z = QC.getClient();
      if (Z && Z.addIntegration) {
        let G = Z.getOptions().integrations;
        for (let Y of G) {
          Z.addIntegration(Y);
        }
        Z.addIntegration(rPQ.spotlightIntegration({
          sidecarUrl: typeof A.spotlight === "string" ? A.spotlight : undefined
        }));
      }
    }
  }
  function BSQ(A) {
    if (A === undefined) {
      return false;
    }
    let B = A && A.getOptions();
    if (B && B.autoSessionTracking !== undefined) {
      return B.autoSessionTracking;
    }
    return false;
  }
  function Ba0(A) {
    if (process.env.SENTRY_RELEASE) {
      return process.env.SENTRY_RELEASE;
    }
    if (kf.GLOBAL_OBJ.SENTRY_RELEASE && kf.GLOBAL_OBJ.SENTRY_RELEASE.id) {
      return kf.GLOBAL_OBJ.SENTRY_RELEASE.id;
    }
    return process.env.GITHUB_SHA || process.env.COMMIT_REF || process.env.VERCEL_GIT_COMMIT_SHA || process.env.VERCEL_GITHUB_COMMIT_SHA || process.env.VERCEL_GITLAB_COMMIT_SHA || process.env.VERCEL_BITBUCKET_COMMIT_SHA || process.env.ZEIT_GITHUB_COMMIT_SHA || process.env.ZEIT_GITLAB_COMMIT_SHA || process.env.ZEIT_BITBUCKET_COMMIT_SHA || process.env.CF_PAGES_COMMIT_SHA || A;
  }
  var Qa0 = kf.createStackParser(kf.nodeStackLineParser(tPQ.createGetModuleFromFilename()));
  function QSQ() {
    QC.startSession();
    process.on("beforeExit", () => {
      let A = QC.getIsolationScope().getSession();
      if (A && !["exited", "crashed"].includes(A.status)) {
        QC.endSession();
      }
    });
  }
  function ZSQ() {
    let A = (process.env.SENTRY_USE_ENVIRONMENT || "").toLowerCase();
    if (!["false", "n", "no", "off", "0"].includes(A)) {
      let B = process.env.SENTRY_TRACE;
      let Q = process.env.SENTRY_BAGGAGE;
      let Z = kf.propagationContextFromHeaders(B, Q);
      QC.getCurrentScope().setPropagationContext(Z);
    }
  }
  Za0.defaultIntegrations = en0;
  Za0.defaultStackParser = Qa0;
  Za0.getDefaultIntegrations = Aa0;
  Za0.getSentryRelease = Ba0;
  Za0.init = ASQ;
  Za0.isAutoSessionTrackingEnabled = BSQ;
}