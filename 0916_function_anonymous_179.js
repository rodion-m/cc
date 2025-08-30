zm0 => {
  Object.defineProperty(zm0, "__esModule", {
    value: true
  });
  var pq = EA();
  var Km0 = l21();
  var TKQ = yl();
  var PKQ = hF1();
  var SKQ = 100;
  var mF1;
  class xl {
    constructor() {
      this._notifyingListeners = false;
      this._scopeListeners = [];
      this._eventProcessors = [];
      this._breadcrumbs = [];
      this._attachments = [];
      this._user = {};
      this._tags = {};
      this._extra = {};
      this._contexts = {};
      this._sdkProcessingMetadata = {};
      this._propagationContext = Hm0();
    }
    static clone(A) {
      if (A) {
        return A.clone();
      } else {
        return new xl();
      }
    }
    clone() {
      let A = new xl();
      A._breadcrumbs = [...this._breadcrumbs];
      A._tags = {
        ...this._tags
      };
      A._extra = {
        ...this._extra
      };
      A._contexts = {
        ...this._contexts
      };
      A._user = this._user;
      A._level = this._level;
      A._span = this._span;
      A._session = this._session;
      A._transactionName = this._transactionName;
      A._fingerprint = this._fingerprint;
      A._eventProcessors = [...this._eventProcessors];
      A._requestSession = this._requestSession;
      A._attachments = [...this._attachments];
      A._sdkProcessingMetadata = {
        ...this._sdkProcessingMetadata
      };
      A._propagationContext = {
        ...this._propagationContext
      };
      A._client = this._client;
      return A;
    }
    setClient(A) {
      this._client = A;
    }
    getClient() {
      return this._client;
    }
    addScopeListener(A) {
      this._scopeListeners.push(A);
    }
    addEventProcessor(A) {
      this._eventProcessors.push(A);
      return this;
    }
    setUser(A) {
      this._user = A || {
        email: undefined,
        id: undefined,
        ip_address: undefined,
        segment: undefined,
        username: undefined
      };
      if (this._session) {
        TKQ.updateSession(this._session, {
          user: A
        });
      }
      this._notifyScopeListeners();
      return this;
    }
    getUser() {
      return this._user;
    }
    getRequestSession() {
      return this._requestSession;
    }
    setRequestSession(A) {
      this._requestSession = A;
      return this;
    }
    setTags(A) {
      this._tags = {
        ...this._tags,
        ...A
      };
      this._notifyScopeListeners();
      return this;
    }
    setTag(A, B) {
      this._tags = {
        ...this._tags,
        [A]: B
      };
      this._notifyScopeListeners();
      return this;
    }
    setExtras(A) {
      this._extra = {
        ...this._extra,
        ...A
      };
      this._notifyScopeListeners();
      return this;
    }
    setExtra(A, B) {
      this._extra = {
        ...this._extra,
        [A]: B
      };
      this._notifyScopeListeners();
      return this;
    }
    setFingerprint(A) {
      this._fingerprint = A;
      this._notifyScopeListeners();
      return this;
    }
    setLevel(A) {
      this._level = A;
      this._notifyScopeListeners();
      return this;
    }
    setTransactionName(A) {
      this._transactionName = A;
      this._notifyScopeListeners();
      return this;
    }
    setContext(A, B) {
      if (B === null) {
        delete this._contexts[A];
      } else {
        this._contexts[A] = B;
      }
      this._notifyScopeListeners();
      return this;
    }
    setSpan(A) {
      this._span = A;
      this._notifyScopeListeners();
      return this;
    }
    getSpan() {
      return this._span;
    }
    getTransaction() {
      let A = this._span;
      return A && A.transaction;
    }
    setSession(A) {
      if (!A) {
        delete this._session;
      } else {
        this._session = A;
      }
      this._notifyScopeListeners();
      return this;
    }
    getSession() {
      return this._session;
    }
    update(A) {
      if (!A) {
        return this;
      }
      let B = typeof A === "function" ? A(this) : A;
      if (B instanceof xl) {
        let Q = B.getScopeData();
        this._tags = {
          ...this._tags,
          ...Q.tags
        };
        this._extra = {
          ...this._extra,
          ...Q.extra
        };
        this._contexts = {
          ...this._contexts,
          ...Q.contexts
        };
        if (Q.user && Object.keys(Q.user).length) {
          this._user = Q.user;
        }
        if (Q.level) {
          this._level = Q.level;
        }
        if (Q.fingerprint.length) {
          this._fingerprint = Q.fingerprint;
        }
        if (B.getRequestSession()) {
          this._requestSession = B.getRequestSession();
        }
        if (Q.propagationContext) {
          this._propagationContext = Q.propagationContext;
        }
      } else if (pq.isPlainObject(B)) {
        let Q = A;
        this._tags = {
          ...this._tags,
          ...Q.tags
        };
        this._extra = {
          ...this._extra,
          ...Q.extra
        };
        this._contexts = {
          ...this._contexts,
          ...Q.contexts
        };
        if (Q.user) {
          this._user = Q.user;
        }
        if (Q.level) {
          this._level = Q.level;
        }
        if (Q.fingerprint) {
          this._fingerprint = Q.fingerprint;
        }
        if (Q.requestSession) {
          this._requestSession = Q.requestSession;
        }
        if (Q.propagationContext) {
          this._propagationContext = Q.propagationContext;
        }
      }
      return this;
    }
    clear() {
      this._breadcrumbs = [];
      this._tags = {};
      this._extra = {};
      this._user = {};
      this._contexts = {};
      this._level = undefined;
      this._transactionName = undefined;
      this._fingerprint = undefined;
      this._requestSession = undefined;
      this._span = undefined;
      this._session = undefined;
      this._notifyScopeListeners();
      this._attachments = [];
      this._propagationContext = Hm0();
      return this;
    }
    addBreadcrumb(A, B) {
      let Q = typeof B === "number" ? B : SKQ;
      if (Q <= 0) {
        return this;
      }
      let Z = {
        timestamp: pq.dateTimestampInSeconds(),
        ...A
      };
      let G = this._breadcrumbs;
      G.push(Z);
      this._breadcrumbs = G.length > Q ? G.slice(-Q) : G;
      this._notifyScopeListeners();
      return this;
    }
    getLastBreadcrumb() {
      return this._breadcrumbs[this._breadcrumbs.length - 1];
    }
    clearBreadcrumbs() {
      this._breadcrumbs = [];
      this._notifyScopeListeners();
      return this;
    }
    addAttachment(A) {
      this._attachments.push(A);
      return this;
    }
    getAttachments() {
      return this.getScopeData().attachments;
    }
    clearAttachments() {
      this._attachments = [];
      return this;
    }
    getScopeData() {
      let {
        _breadcrumbs: A,
        _attachments: B,
        _contexts: Q,
        _tags: Z,
        _extra: G,
        _user: Y,
        _level: I,
        _fingerprint: W,
        _eventProcessors: J,
        _propagationContext: X,
        _sdkProcessingMetadata: F,
        _transactionName: V,
        _span: K
      } = this;
      return {
        breadcrumbs: A,
        attachments: B,
        contexts: Q,
        tags: Z,
        extra: G,
        user: Y,
        level: I,
        fingerprint: W || [],
        eventProcessors: J,
        propagationContext: X,
        sdkProcessingMetadata: F,
        transactionName: V,
        span: K
      };
    }
    applyToEvent(A, B = {}, Q = []) {
      PKQ.applyScopeDataToEvent(A, this.getScopeData());
      let Z = [...Q, ...Km0.getGlobalEventProcessors(), ...this._eventProcessors];
      return Km0.notifyEventProcessors(Z, A, B);
    }
    setSDKProcessingMetadata(A) {
      this._sdkProcessingMetadata = {
        ...this._sdkProcessingMetadata,
        ...A
      };
      return this;
    }
    setPropagationContext(A) {
      this._propagationContext = A;
      return this;
    }
    getPropagationContext() {
      return this._propagationContext;
    }
    captureException(A, B) {
      let Q = B && B.event_id ? B.event_id : pq.uuid4();
      if (!this._client) {
        pq.logger.warn("No client configured on scope - will not capture exception!");
        return Q;
      }
      let Z = new Error("Sentry syntheticException");
      this._client.captureException(A, {
        originalException: A,
        syntheticException: Z,
        ...B,
        event_id: Q
      }, this);
      return Q;
    }
    captureMessage(A, B, Q) {
      let Z = Q && Q.event_id ? Q.event_id : pq.uuid4();
      if (!this._client) {
        pq.logger.warn("No client configured on scope - will not capture message!");
        return Z;
      }
      let G = new Error(A);
      this._client.captureMessage(A, B, {
        originalException: A,
        syntheticException: G,
        ...Q,
        event_id: Z
      }, this);
      return Z;
    }
    captureEvent(A, B) {
      let Q = B && B.event_id ? B.event_id : pq.uuid4();
      if (!this._client) {
        pq.logger.warn("No client configured on scope - will not capture event!");
        return Q;
      }
      this._client.captureEvent(A, {
        ...B,
        event_id: Q
      }, this);
      return Q;
    }
    _notifyScopeListeners() {
      if (!this._notifyingListeners) {
        this._notifyingListeners = true;
        this._scopeListeners.forEach(A => {
          A(this);
        });
        this._notifyingListeners = false;
      }
    }
  }
  function jKQ() {
    if (!mF1) {
      mF1 = new xl();
    }
    return mF1;
  }
  function yKQ(A) {
    mF1 = A;
  }
  function Hm0() {
    return {
      traceId: pq.uuid4(),
      spanId: pq.uuid4().substring(16)
    };
  }
  zm0.Scope = xl;
  zm0.getGlobalScope = jKQ;
  zm0.setGlobalScope = yKQ;
}