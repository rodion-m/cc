Ym0 => {
  Object.defineProperty(Ym0, "__esModule", {
    value: true
  });
  var IR = EA();
  var KVQ = jl();
  var uF1 = pY();
  var pG = lq();
  var rc1 = yl();
  var HVQ = fF1();
  function zVQ(A, B) {
    return pG.getCurrentHub().captureException(A, HVQ.parseEventHintOrCaptureContext(B));
  }
  function DVQ(A, B) {
    let Q = typeof B === "string" ? B : undefined;
    let Z = typeof B !== "string" ? {
      captureContext: B
    } : undefined;
    return pG.getCurrentHub().captureMessage(A, Q, Z);
  }
  function CVQ(A, B) {
    return pG.getCurrentHub().captureEvent(A, B);
  }
  function UVQ(A) {
    pG.getCurrentHub().configureScope(A);
  }
  function EVQ(A, B) {
    pG.getCurrentHub().addBreadcrumb(A, B);
  }
  function $VQ(A, B) {
    pG.getCurrentHub().setContext(A, B);
  }
  function wVQ(A) {
    pG.getCurrentHub().setExtras(A);
  }
  function qVQ(A, B) {
    pG.getCurrentHub().setExtra(A, B);
  }
  function NVQ(A) {
    pG.getCurrentHub().setTags(A);
  }
  function LVQ(A, B) {
    pG.getCurrentHub().setTag(A, B);
  }
  function MVQ(A) {
    pG.getCurrentHub().setUser(A);
  }
  function Zm0(...A) {
    let B = pG.getCurrentHub();
    if (A.length === 2) {
      let [Q, Z] = A;
      if (!Q) {
        return B.withScope(Z);
      }
      return B.withScope(() => {
        B.getStackTop().scope = Q;
        return Z(Q);
      });
    }
    return B.withScope(A[0]);
  }
  function OVQ(A) {
    return pG.runWithAsyncContext(() => {
      return A(pG.getIsolationScope());
    });
  }
  function RVQ(A, B) {
    return Zm0(Q => {
      Q.setSpan(A);
      return B(Q);
    });
  }
  function TVQ(A, B) {
    return pG.getCurrentHub().startTransaction({
      ...A
    }, B);
  }
  function oc1(A, B) {
    let Q = i21();
    let Z = Df();
    if (!Z) {
      if (uF1.DEBUG_BUILD) {
        IR.logger.warn("Cannot capture check-in. No client defined.");
      }
    } else if (!Z.captureCheckIn) {
      if (uF1.DEBUG_BUILD) {
        IR.logger.warn("Cannot capture check-in. Client does not support sending check-ins.");
      }
    } else {
      return Z.captureCheckIn(A, B, Q);
    }
    return IR.uuid4();
  }
  function PVQ(A, B, Q) {
    let Z = oc1({
      monitorSlug: A,
      status: "in_progress"
    }, Q);
    let G = IR.timestampInSeconds();
    function Y(W) {
      oc1({
        monitorSlug: A,
        status: W,
        checkInId: Z,
        duration: IR.timestampInSeconds() - G
      });
    }
    let I;
    try {
      I = B();
    } catch (W) {
      Y("error");
      throw W;
    }
    if (IR.isThenable(I)) {
      Promise.resolve(I).then(() => {
        Y("ok");
      }, () => {
        Y("error");
      });
    } else {
      Y("ok");
    }
    return I;
  }
  async function SVQ(A) {
    let B = Df();
    if (B) {
      return B.flush(A);
    }
    if (uF1.DEBUG_BUILD) {
      IR.logger.warn("Cannot flush events. No client defined.");
    }
    return Promise.resolve(false);
  }
  async function jVQ(A) {
    let B = Df();
    if (B) {
      return B.close(A);
    }
    if (uF1.DEBUG_BUILD) {
      IR.logger.warn("Cannot flush events and disable SDK. No client defined.");
    }
    return Promise.resolve(false);
  }
  function yVQ() {
    return pG.getCurrentHub().lastEventId();
  }
  function Df() {
    return pG.getCurrentHub().getClient();
  }
  function kVQ() {
    return !!Df();
  }
  function i21() {
    return pG.getCurrentHub().getScope();
  }
  function _VQ(A) {
    let B = Df();
    let Q = pG.getIsolationScope();
    let Z = i21();
    let {
      release: G,
      environment: Y = KVQ.DEFAULT_ENVIRONMENT
    } = B && B.getOptions() || {};
    let {
      userAgent: I
    } = IR.GLOBAL_OBJ.navigator || {};
    let W = rc1.makeSession({
      release: G,
      environment: Y,
      user: Z.getUser() || Q.getUser(),
      ...(I && {
        userAgent: I
      }),
      ...A
    });
    let J = Q.getSession();
    if (J && J.status === "ok") {
      rc1.updateSession(J, {
        status: "exited"
      });
    }
    tc1();
    Q.setSession(W);
    Z.setSession(W);
    return W;
  }
  function tc1() {
    let A = pG.getIsolationScope();
    let B = i21();
    let Q = B.getSession() || A.getSession();
    if (Q) {
      rc1.closeSession(Q);
    }
    Gm0();
    A.setSession();
    B.setSession();
  }
  function Gm0() {
    let A = pG.getIsolationScope();
    let B = i21();
    let Q = Df();
    let Z = B.getSession() || A.getSession();
    if (Z && Q && Q.captureSession) {
      Q.captureSession(Z);
    }
  }
  function xVQ(A = false) {
    if (A) {
      tc1();
      return;
    }
    Gm0();
  }
  Ym0.addBreadcrumb = EVQ;
  Ym0.captureCheckIn = oc1;
  Ym0.captureEvent = CVQ;
  Ym0.captureException = zVQ;
  Ym0.captureMessage = DVQ;
  Ym0.captureSession = xVQ;
  Ym0.close = jVQ;
  Ym0.configureScope = UVQ;
  Ym0.endSession = tc1;
  Ym0.flush = SVQ;
  Ym0.getClient = Df;
  Ym0.getCurrentScope = i21;
  Ym0.isInitialized = kVQ;
  Ym0.lastEventId = yVQ;
  Ym0.setContext = $VQ;
  Ym0.setExtra = qVQ;
  Ym0.setExtras = wVQ;
  Ym0.setTag = LVQ;
  Ym0.setTags = NVQ;
  Ym0.setUser = MVQ;
  Ym0.startSession = _VQ;
  Ym0.startTransaction = TVQ;
  Ym0.withActiveSpan = RVQ;
  Ym0.withIsolationScope = OVQ;
  Ym0.withMonitor = PVQ;
  Ym0.withScope = Zm0;
}