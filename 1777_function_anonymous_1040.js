(nE8, GaA) => {
  var v94 = X1("node:net");
  var AaA = X1("node:assert");
  var ZaA = s4();
  var {
    InvalidArgumentError: b94,
    ConnectTimeoutError: f94
  } = E8();
  var u$1 = vQ0();
  function BaA() {}
  var bQ0;
  var fQ0;
  if (global.FinalizationRegistry && !process.env.NODE_V8_COVERAGE && !process.env.UNDICI_NO_FG) {
    fQ0 = class A {
      constructor(B) {
        this._maxCachedSessions = B;
        this._sessionCache = new Map();
        this._sessionRegistry = new global.FinalizationRegistry(Q => {
          if (this._sessionCache.size < this._maxCachedSessions) {
            return;
          }
          let Z = this._sessionCache.get(Q);
          if (Z !== undefined && Z.deref() === undefined) {
            this._sessionCache.delete(Q);
          }
        });
      }
      get(B) {
        let Q = this._sessionCache.get(B);
        if (Q) {
          return Q.deref();
        } else {
          return null;
        }
      }
      set(B, Q) {
        if (this._maxCachedSessions === 0) {
          return;
        }
        this._sessionCache.set(B, new WeakRef(Q));
        this._sessionRegistry.register(Q, B);
      }
    };
  } else {
    fQ0 = class A {
      constructor(B) {
        this._maxCachedSessions = B;
        this._sessionCache = new Map();
      }
      get(B) {
        return this._sessionCache.get(B);
      }
      set(B, Q) {
        if (this._maxCachedSessions === 0) {
          return;
        }
        if (this._sessionCache.size >= this._maxCachedSessions) {
          let {
            value: Z
          } = this._sessionCache.keys().next();
          this._sessionCache.delete(Z);
        }
        this._sessionCache.set(B, Q);
      }
    };
  }
  function h94({
    allowH2: A,
    maxCachedSessions: B,
    socketPath: Q,
    timeout: Z,
    session: G,
    ...Y
  }) {
    if (B != null && (!Number.isInteger(B) || B < 0)) {
      throw new b94("maxCachedSessions must be a positive integer or zero");
    }
    let I = {
      path: Q,
      ...Y
    };
    let W = new fQ0(B == null ? 100 : B);
    Z = Z == null ? 10000 : Z;
    A = A ?? false;
    return function J({
      hostname: X,
      host: F,
      protocol: V,
      port: K,
      servername: H,
      localAddress: z,
      httpSocket: D
    }, C) {
      let w;
      if (V === "https:") {
        if (!bQ0) {
          bQ0 = X1("node:tls");
        }
        H = H || I.servername || ZaA.getServerName(F) || null;
        let N = H || X;
        AaA(N);
        let T = G || W.get(N) || null;
        K = K || 443;
        w = bQ0.connect({
          highWaterMark: 16384,
          ...I,
          servername: H,
          session: T,
          localAddress: z,
          ALPNProtocols: A ? ["http/1.1", "h2"] : ["http/1.1"],
          socket: D,
          port: K,
          host: X
        });
        w.on("session", function (M) {
          W.set(N, M);
        });
      } else {
        AaA(!D, "httpSocket can only be sent on TLS update");
        K = K || 80;
        w = v94.connect({
          highWaterMark: 65536,
          ...I,
          localAddress: z,
          port: K,
          host: X
        });
      }
      if (I.keepAlive == null || I.keepAlive) {
        let N = I.keepAliveInitialDelay === undefined ? 60000 : I.keepAliveInitialDelay;
        w.setKeepAlive(true, N);
      }
      let L = g94(new WeakRef(w), {
        timeout: Z,
        hostname: X,
        port: K
      });
      w.setNoDelay(true).once(V === "https:" ? "secureConnect" : "connect", function () {
        queueMicrotask(L);
        if (C) {
          let N = C;
          C = null;
          N(null, this);
        }
      }).on("error", function (N) {
        queueMicrotask(L);
        if (C) {
          let T = C;
          C = null;
          T(N);
        }
      });
      return w;
    };
  }
  var g94 = process.platform === "win32" ? (A, B) => {
    if (!B.timeout) {
      return BaA;
    }
    let Q = null;
    let Z = null;
    let G = u$1.setFastTimeout(() => {
      Q = setImmediate(() => {
        Z = setImmediate(() => QaA(A.deref(), B));
      });
    }, B.timeout);
    return () => {
      u$1.clearFastTimeout(G);
      clearImmediate(Q);
      clearImmediate(Z);
    };
  } : (A, B) => {
    if (!B.timeout) {
      return BaA;
    }
    let Q = null;
    let Z = u$1.setFastTimeout(() => {
      Q = setImmediate(() => {
        QaA(A.deref(), B);
      });
    }, B.timeout);
    return () => {
      u$1.clearFastTimeout(Z);
      clearImmediate(Q);
    };
  };
  function QaA(A, B) {
    if (A == null) {
      return;
    }
    let Q = "Connect Timeout Error";
    if (Array.isArray(A.autoSelectFamilyAttemptedAddresses)) {
      Q += ` (attempted addresses: ${A.autoSelectFamilyAttemptedAddresses.join(", ")},`;
    } else {
      Q += ` (attempted address: ${B.hostname}:${B.port},`;
    }
    Q += ` timeout: ${B.timeout}ms)`;
    ZaA.destroy(A, new f94(Q));
  }
  GaA.exports = h94;
}