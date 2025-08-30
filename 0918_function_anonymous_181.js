wm0 => {
  Object.defineProperty(wm0, "__esModule", {
    value: true
  });
  var gF = EA();
  var fKQ = jl();
  var Al1 = pY();
  var Cm0 = gF1();
  var Bl1 = yl();
  var hKQ = dF1();
  var cF1 = parseFloat(hKQ.SDK_VERSION);
  var gKQ = 100;
  class s21 {
    constructor(A, B, Q, Z = cF1) {
      this._version = Z;
      let G;
      if (!B) {
        G = new Cm0.Scope();
        G.setClient(A);
      } else {
        G = B;
      }
      let Y;
      if (!Q) {
        Y = new Cm0.Scope();
        Y.setClient(A);
      } else {
        Y = Q;
      }
      this._stack = [{
        scope: G
      }];
      if (A) {
        this.bindClient(A);
      }
      this._isolationScope = Y;
    }
    isOlderThan(A) {
      return this._version < A;
    }
    bindClient(A) {
      let B = this.getStackTop();
      B.client = A;
      B.scope.setClient(A);
      if (A && A.setupIntegrations) {
        A.setupIntegrations();
      }
    }
    pushScope() {
      let A = this.getScope().clone();
      this.getStack().push({
        client: this.getClient(),
        scope: A
      });
      return A;
    }
    popScope() {
      if (this.getStack().length <= 1) {
        return false;
      }
      return !!this.getStack().pop();
    }
    withScope(A) {
      let B = this.pushScope();
      let Q;
      try {
        Q = A(B);
      } catch (Z) {
        this.popScope();
        throw Z;
      }
      if (gF.isThenable(Q)) {
        return Q.then(Z => {
          this.popScope();
          return Z;
        }, Z => {
          this.popScope();
          throw Z;
        });
      }
      this.popScope();
      return Q;
    }
    getClient() {
      return this.getStackTop().client;
    }
    getScope() {
      return this.getStackTop().scope;
    }
    getIsolationScope() {
      return this._isolationScope;
    }
    getStack() {
      return this._stack;
    }
    getStackTop() {
      return this._stack[this._stack.length - 1];
    }
    captureException(A, B) {
      let Q = this._lastEventId = B && B.event_id ? B.event_id : gF.uuid4();
      let Z = new Error("Sentry syntheticException");
      this.getScope().captureException(A, {
        originalException: A,
        syntheticException: Z,
        ...B,
        event_id: Q
      });
      return Q;
    }
    captureMessage(A, B, Q) {
      let Z = this._lastEventId = Q && Q.event_id ? Q.event_id : gF.uuid4();
      let G = new Error(A);
      this.getScope().captureMessage(A, B, {
        originalException: A,
        syntheticException: G,
        ...Q,
        event_id: Z
      });
      return Z;
    }
    captureEvent(A, B) {
      let Q = B && B.event_id ? B.event_id : gF.uuid4();
      if (!A.type) {
        this._lastEventId = Q;
      }
      this.getScope().captureEvent(A, {
        ...B,
        event_id: Q
      });
      return Q;
    }
    lastEventId() {
      return this._lastEventId;
    }
    addBreadcrumb(A, B) {
      let {
        scope: Q,
        client: Z
      } = this.getStackTop();
      if (!Z) {
        return;
      }
      let {
        beforeBreadcrumb: G = null,
        maxBreadcrumbs: Y = gKQ
      } = Z.getOptions && Z.getOptions() || {};
      if (Y <= 0) {
        return;
      }
      let W = {
        timestamp: gF.dateTimestampInSeconds(),
        ...A
      };
      let J = G ? gF.consoleSandbox(() => G(W, B)) : W;
      if (J === null) {
        return;
      }
      if (Z.emit) {
        Z.emit("beforeAddBreadcrumb", J, B);
      }
      Q.addBreadcrumb(J, Y);
    }
    setUser(A) {
      this.getScope().setUser(A);
      this.getIsolationScope().setUser(A);
    }
    setTags(A) {
      this.getScope().setTags(A);
      this.getIsolationScope().setTags(A);
    }
    setExtras(A) {
      this.getScope().setExtras(A);
      this.getIsolationScope().setExtras(A);
    }
    setTag(A, B) {
      this.getScope().setTag(A, B);
      this.getIsolationScope().setTag(A, B);
    }
    setExtra(A, B) {
      this.getScope().setExtra(A, B);
      this.getIsolationScope().setExtra(A, B);
    }
    setContext(A, B) {
      this.getScope().setContext(A, B);
      this.getIsolationScope().setContext(A, B);
    }
    configureScope(A) {
      let {
        scope: B,
        client: Q
      } = this.getStackTop();
      if (Q) {
        A(B);
      }
    }
    run(A) {
      let B = Ql1(this);
      try {
        A(this);
      } finally {
        Ql1(B);
      }
    }
    getIntegration(A) {
      let B = this.getClient();
      if (!B) {
        return null;
      }
      try {
        return B.getIntegration(A);
      } catch (Q) {
        if (Al1.DEBUG_BUILD) {
          gF.logger.warn(`Cannot retrieve integration ${A.id} from the current Hub`);
        }
        return null;
      }
    }
    startTransaction(A, B) {
      let Q = this._callExtensionMethod("startTransaction", A, B);
      if (Al1.DEBUG_BUILD && !Q) {
        if (!this.getClient()) {
          gF.logger.warn("Tracing extension 'startTransaction' is missing. You should 'init' the SDK before calling 'startTransaction'");
        } else {
          gF.logger.warn(`Tracing extension 'startTransaction' has not been added. Call 'addTracingExtensions' before calling 'init':
Sentry.addTracingExtensions();
Sentry.init({...});
`);
        }
      }
      return Q;
    }
    traceHeaders() {
      return this._callExtensionMethod("traceHeaders");
    }
    captureSession(A = false) {
      if (A) {
        return this.endSession();
      }
      this._sendSessionUpdate();
    }
    endSession() {
      let B = this.getStackTop().scope;
      let Q = B.getSession();
      if (Q) {
        Bl1.closeSession(Q);
      }
      this._sendSessionUpdate();
      B.setSession();
    }
    startSession(A) {
      let {
        scope: B,
        client: Q
      } = this.getStackTop();
      let {
        release: Z,
        environment: G = fKQ.DEFAULT_ENVIRONMENT
      } = Q && Q.getOptions() || {};
      let {
        userAgent: Y
      } = gF.GLOBAL_OBJ.navigator || {};
      let I = Bl1.makeSession({
        release: Z,
        environment: G,
        user: B.getUser(),
        ...(Y && {
          userAgent: Y
        }),
        ...A
      });
      let W = B.getSession && B.getSession();
      if (W && W.status === "ok") {
        Bl1.updateSession(W, {
          status: "exited"
        });
      }
      this.endSession();
      B.setSession(I);
      return I;
    }
    shouldSendDefaultPii() {
      let A = this.getClient();
      let B = A && A.getOptions();
      return Boolean(B && B.sendDefaultPii);
    }
    _sendSessionUpdate() {
      let {
        scope: A,
        client: B
      } = this.getStackTop();
      let Q = A.getSession();
      if (Q && B && B.captureSession) {
        B.captureSession(Q);
      }
    }
    _callExtensionMethod(A, ...B) {
      let Z = Uf().__SENTRY__;
      if (Z && Z.extensions && typeof Z.extensions[A] === "function") {
        return Z.extensions[A].apply(this, B);
      }
      if (Al1.DEBUG_BUILD) {
        gF.logger.warn(`Extension method ${A} couldn't be found, doing nothing.`);
      }
    }
  }
  function Uf() {
    gF.GLOBAL_OBJ.__SENTRY__ = gF.GLOBAL_OBJ.__SENTRY__ || {
      extensions: {},
      hub: undefined
    };
    return gF.GLOBAL_OBJ;
  }
  function Ql1(A) {
    let B = Uf();
    let Q = a21(B);
    lF1(B, A);
    return Q;
  }
  function Um0() {
    let A = Uf();
    if (A.__SENTRY__ && A.__SENTRY__.acs) {
      let B = A.__SENTRY__.acs.getCurrentHub();
      if (B) {
        return B;
      }
    }
    return Em0(A);
  }
  function uKQ() {
    return Um0().getIsolationScope();
  }
  function Em0(A = Uf()) {
    if (!$m0(A) || a21(A).isOlderThan(cF1)) {
      lF1(A, new s21());
    }
    return a21(A);
  }
  function mKQ(A, B = Em0()) {
    if (!$m0(A) || a21(A).isOlderThan(cF1)) {
      let Q = B.getClient();
      let Z = B.getScope();
      let G = B.getIsolationScope();
      lF1(A, new s21(Q, Z.clone(), G.clone()));
    }
  }
  function dKQ(A) {
    let B = Uf();
    B.__SENTRY__ = B.__SENTRY__ || {};
    B.__SENTRY__.acs = A;
  }
  function cKQ(A, B = {}) {
    let Q = Uf();
    if (Q.__SENTRY__ && Q.__SENTRY__.acs) {
      return Q.__SENTRY__.acs.runWithAsyncContext(A, B);
    }
    return A();
  }
  function $m0(A) {
    return !!A && !!A.__SENTRY__ && !!A.__SENTRY__.hub;
  }
  function a21(A) {
    return gF.getGlobalSingleton("hub", () => new s21(), A);
  }
  function lF1(A, B) {
    if (!A) {
      return false;
    }
    let Q = A.__SENTRY__ = A.__SENTRY__ || {};
    Q.hub = B;
    return true;
  }
  wm0.API_VERSION = cF1;
  wm0.Hub = s21;
  wm0.ensureHubOnCarrier = mKQ;
  wm0.getCurrentHub = Um0;
  wm0.getHubFromCarrier = a21;
  wm0.getIsolationScope = uKQ;
  wm0.getMainCarrier = Uf;
  wm0.makeMain = Ql1;
  wm0.runWithAsyncContext = cKQ;
  wm0.setAsyncContextStrategy = dKQ;
  wm0.setHubOnCarrier = lF1;
}