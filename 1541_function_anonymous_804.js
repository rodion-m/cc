(yF8, ezA) => {
  var {
    create: BV9,
    defineProperty: C91,
    getOwnPropertyDescriptor: QV9,
    getOwnPropertyNames: ZV9,
    getPrototypeOf: GV9
  } = Object;
  var YV9 = Object.prototype.hasOwnProperty;
  var j7 = (A, B) => C91(A, "name", {
    value: B,
    configurable: true
  });
  var IV9 = (A, B) => {
    for (var Q in B) {
      C91(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var lzA = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of ZV9(B)) {
        if (!YV9.call(A, G) && G !== Q) {
          C91(A, G, {
            get: () => B[G],
            enumerable: !(Z = QV9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var WV9 = (A, B, Q) => {
    Q = A != null ? BV9(GV9(A)) : {};
    return lzA(B || !A || !A.__esModule ? C91(Q, "default", {
      value: A,
      enumerable: true
    }) : Q, A);
  };
  var JV9 = A => lzA(C91({}, "__esModule", {
    value: true
  }), A);
  var pzA = {};
  IV9(pzA, {
    DEFAULT_REQUEST_TIMEOUT: () => ozA,
    NodeHttp2Handler: () => EV9,
    NodeHttpHandler: () => zV9,
    streamCollector: () => wV9
  });
  ezA.exports = JV9(pzA);
  var izA = yzA();
  var nzA = gzA();
  var so1 = X1("http");
  var ro1 = X1("https");
  var XV9 = ["ECONNRESET", "EPIPE", "ETIMEDOUT"];
  var azA = j7(A => {
    let B = {};
    for (let Q of Object.keys(A)) {
      let Z = A[Q];
      B[Q] = Array.isArray(Z) ? Z.join(",") : Z;
    }
    return B;
  }, "getTransformedHeaders");
  var yK = {
    setTimeout: (A, B) => setTimeout(A, B),
    clearTimeout: A => clearTimeout(A)
  };
  var uzA = 1000;
  var FV9 = j7((A, B, Q = 0) => {
    if (!Q) {
      return -1;
    }
    let Z = j7(G => {
      let Y = yK.setTimeout(() => {
        A.destroy();
        B(Object.assign(new Error(`Socket timed out without establishing a connection within ${Q} ms`), {
          name: "TimeoutError"
        }));
      }, Q - G);
      let I = j7(W => {
        if (W?.connecting) {
          W.on("connect", () => {
            yK.clearTimeout(Y);
          });
        } else {
          yK.clearTimeout(Y);
        }
      }, "doWithSocket");
      if (A.socket) {
        I(A.socket);
      } else {
        A.on("socket", I);
      }
    }, "registerTimeout");
    if (Q < 2000) {
      Z(0);
      return 0;
    }
    return yK.setTimeout(Z.bind(null, uzA), uzA);
  }, "setConnectionTimeout");
  var VV9 = 3000;
  var KV9 = j7((A, {
    keepAlive: B,
    keepAliveMsecs: Q
  }, Z = VV9) => {
    if (B !== true) {
      return -1;
    }
    let G = j7(() => {
      if (A.socket) {
        A.socket.setKeepAlive(B, Q || 0);
      } else {
        A.on("socket", Y => {
          Y.setKeepAlive(B, Q || 0);
        });
      }
    }, "registerListener");
    if (Z === 0) {
      G();
      return 0;
    }
    return yK.setTimeout(G, Z);
  }, "setSocketKeepAlive");
  var mzA = 3000;
  var HV9 = j7((A, B, Q = ozA) => {
    let Z = j7(G => {
      let Y = Q - G;
      let I = j7(() => {
        A.destroy();
        B(Object.assign(new Error(`Connection timed out after ${Q} ms`), {
          name: "TimeoutError"
        }));
      }, "onTimeout");
      if (A.socket) {
        A.socket.setTimeout(Y, I);
        A.on("close", () => A.socket?.removeListener("timeout", I));
      } else {
        A.setTimeout(Y, I);
      }
    }, "registerTimeout");
    if (Q > 0 && Q < 6000) {
      Z(0);
      return 0;
    }
    return yK.setTimeout(Z.bind(null, Q === 0 ? 0 : mzA), mzA);
  }, "setSocketTimeout");
  var szA = X1("stream");
  var dzA = 6000;
  async function oo1(A, B, Q = dzA) {
    let Z = B.headers ?? {};
    let G = Z.Expect || Z.expect;
    let Y = -1;
    let I = true;
    if (G === "100-continue") {
      I = await Promise.race([new Promise(W => {
        Y = Number(yK.setTimeout(() => W(true), Math.max(dzA, Q)));
      }), new Promise(W => {
        A.on("continue", () => {
          yK.clearTimeout(Y);
          W(true);
        });
        A.on("response", () => {
          yK.clearTimeout(Y);
          W(false);
        });
        A.on("error", () => {
          yK.clearTimeout(Y);
          W(false);
        });
      })]);
    }
    if (I) {
      rzA(A, B.body);
    }
  }
  j7(oo1, "writeRequestBody");
  function rzA(A, B) {
    if (B instanceof szA.Readable) {
      B.pipe(A);
      return;
    }
    if (B) {
      if (Buffer.isBuffer(B) || typeof B === "string") {
        A.end(B);
        return;
      }
      let Q = B;
      if (typeof Q === "object" && Q.buffer && typeof Q.byteOffset === "number" && typeof Q.byteLength === "number") {
        A.end(Buffer.from(Q.buffer, Q.byteOffset, Q.byteLength));
        return;
      }
      A.end(Buffer.from(B));
      return;
    }
    A.end();
  }
  j7(rzA, "writeBody");
  var ozA = 0;
  var zV9 = class A {
    constructor(B) {
      this.socketWarningTimestamp = 0;
      this.metadata = {
        handlerProtocol: "http/1.1"
      };
      this.configProvider = new Promise((Q, Z) => {
        if (typeof B === "function") {
          B().then(G => {
            Q(this.resolveDefaultConfig(G));
          }).catch(Z);
        } else {
          Q(this.resolveDefaultConfig(B));
        }
      });
    }
    static {
      j7(this, "NodeHttpHandler");
    }
    static create(B) {
      if (typeof B?.handle === "function") {
        return B;
      }
      return new A(B);
    }
    static checkSocketUsage(B, Q, Z = console) {
      let {
        sockets: G,
        requests: Y,
        maxSockets: I
      } = B;
      if (typeof I !== "number" || I === Infinity) {
        return Q;
      }
      let W = 15000;
      if (Date.now() - W < Q) {
        return Q;
      }
      if (G && Y) {
        for (let J in G) {
          let X = G[J]?.length ?? 0;
          let F = Y[J]?.length ?? 0;
          if (X >= I && F >= I * 2) {
            Z?.warn?.(`@smithy/node-http-handler:WARN - socket usage at capacity=${X} and ${F} additional requests are enqueued.
See https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/node-configuring-maxsockets.html
or increase socketAcquisitionWarningTimeout=(millis) in the NodeHttpHandler config.`);
            return Date.now();
          }
        }
      }
      return Q;
    }
    resolveDefaultConfig(B) {
      let {
        requestTimeout: Q,
        connectionTimeout: Z,
        socketTimeout: G,
        socketAcquisitionWarningTimeout: Y,
        httpAgent: I,
        httpsAgent: W
      } = B || {};
      let J = true;
      let X = 50;
      return {
        connectionTimeout: Z,
        requestTimeout: Q ?? G,
        socketAcquisitionWarningTimeout: Y,
        httpAgent: (() => {
          if (I instanceof so1.Agent || typeof I?.destroy === "function") {
            return I;
          }
          return new so1.Agent({
            keepAlive: true,
            maxSockets: 50,
            ...I
          });
        })(),
        httpsAgent: (() => {
          if (W instanceof ro1.Agent || typeof W?.destroy === "function") {
            return W;
          }
          return new ro1.Agent({
            keepAlive: true,
            maxSockets: 50,
            ...W
          });
        })(),
        logger: console
      };
    }
    destroy() {
      this.config?.httpAgent?.destroy();
      this.config?.httpsAgent?.destroy();
    }
    async handle(B, {
      abortSignal: Q
    } = {}) {
      if (!this.config) {
        this.config = await this.configProvider;
      }
      return new Promise((Z, G) => {
        let Y = undefined;
        let I = [];
        let W = j7(async N => {
          await Y;
          I.forEach(yK.clearTimeout);
          Z(N);
        }, "resolve");
        let J = j7(async N => {
          await Y;
          I.forEach(yK.clearTimeout);
          G(N);
        }, "reject");
        if (!this.config) {
          throw new Error("Node HTTP request handler config is not resolved");
        }
        if (Q?.aborted) {
          let N = new Error("Request aborted");
          N.name = "AbortError";
          J(N);
          return;
        }
        let X = B.protocol === "https:";
        let F = X ? this.config.httpsAgent : this.config.httpAgent;
        I.push(yK.setTimeout(() => {
          this.socketWarningTimestamp = A.checkSocketUsage(F, this.socketWarningTimestamp, this.config.logger);
        }, this.config.socketAcquisitionWarningTimeout ?? (this.config.requestTimeout ?? 2000) + (this.config.connectionTimeout ?? 1000)));
        let V = nzA.buildQueryString(B.query || {});
        let K = undefined;
        if (B.username != null || B.password != null) {
          let N = B.username ?? "";
          let T = B.password ?? "";
          K = `${N}:${T}`;
        }
        let H = B.path;
        if (V) {
          H += `?${V}`;
        }
        if (B.fragment) {
          H += `#${B.fragment}`;
        }
        let z = B.hostname ?? "";
        if (z[0] === "[" && z.endsWith("]")) {
          z = B.hostname.slice(1, -1);
        } else {
          z = B.hostname;
        }
        let D = {
          headers: B.headers,
          host: z,
          method: B.method,
          path: H,
          port: B.port,
          agent: F,
          auth: K
        };
        let w = (X ? ro1.request : so1.request)(D, N => {
          let T = new izA.HttpResponse({
            statusCode: N.statusCode || -1,
            reason: N.statusMessage,
            headers: azA(N.headers),
            body: N
          });
          W({
            response: T
          });
        });
        w.on("error", N => {
          if (XV9.includes(N.code)) {
            J(Object.assign(N, {
              name: "TimeoutError"
            }));
          } else {
            J(N);
          }
        });
        if (Q) {
          let N = j7(() => {
            w.destroy();
            let T = new Error("Request aborted");
            T.name = "AbortError";
            J(T);
          }, "onAbort");
          if (typeof Q.addEventListener === "function") {
            let T = Q;
            T.addEventListener("abort", N, {
              once: true
            });
            w.once("close", () => T.removeEventListener("abort", N));
          } else {
            Q.onabort = N;
          }
        }
        I.push(FV9(w, J, this.config.connectionTimeout));
        I.push(HV9(w, J, this.config.requestTimeout));
        let L = D.agent;
        if (typeof L === "object" && "keepAlive" in L) {
          I.push(KV9(w, {
            keepAlive: L.keepAlive,
            keepAliveMsecs: L.keepAliveMsecs
          }));
        }
        Y = oo1(w, B, this.config.requestTimeout).catch(N => {
          I.forEach(yK.clearTimeout);
          return G(N);
        });
      });
    }
    updateHttpClientConfig(B, Q) {
      this.config = undefined;
      this.configProvider = this.configProvider.then(Z => {
        return {
          ...Z,
          [B]: Q
        };
      });
    }
    httpHandlerConfigs() {
      return this.config ?? {};
    }
  };
  var czA = X1("http2");
  var DV9 = WV9(X1("http2"));
  var CV9 = class {
    constructor(A) {
      this.sessions = [];
      this.sessions = A ?? [];
    }
    static {
      j7(this, "NodeHttp2ConnectionPool");
    }
    poll() {
      if (this.sessions.length > 0) {
        return this.sessions.shift();
      }
    }
    offerLast(A) {
      this.sessions.push(A);
    }
    contains(A) {
      return this.sessions.includes(A);
    }
    remove(A) {
      this.sessions = this.sessions.filter(B => B !== A);
    }
    [Symbol.iterator]() {
      return this.sessions[Symbol.iterator]();
    }
    destroy(A) {
      for (let B of this.sessions) {
        if (B === A) {
          if (!B.destroyed) {
            B.destroy();
          }
        }
      }
    }
  };
  var UV9 = class {
    constructor(A) {
      this.sessionCache = new Map();
      this.config = A;
      if (this.config.maxConcurrency && this.config.maxConcurrency <= 0) {
        throw new RangeError("maxConcurrency must be greater than zero.");
      }
    }
    static {
      j7(this, "NodeHttp2ConnectionManager");
    }
    lease(A, B) {
      let Q = this.getUrlString(A);
      let Z = this.sessionCache.get(Q);
      if (Z) {
        let W = Z.poll();
        if (W && !this.config.disableConcurrency) {
          return W;
        }
      }
      let G = DV9.default.connect(Q);
      if (this.config.maxConcurrency) {
        G.settings({
          maxConcurrentStreams: this.config.maxConcurrency
        }, W => {
          if (W) {
            throw new Error("Fail to set maxConcurrentStreams to " + this.config.maxConcurrency + "when creating new session for " + A.destination.toString());
          }
        });
      }
      G.unref();
      let Y = j7(() => {
        G.destroy();
        this.deleteSession(Q, G);
      }, "destroySessionCb");
      G.on("goaway", Y);
      G.on("error", Y);
      G.on("frameError", Y);
      G.on("close", () => this.deleteSession(Q, G));
      if (B.requestTimeout) {
        G.setTimeout(B.requestTimeout, Y);
      }
      let I = this.sessionCache.get(Q) || new CV9();
      I.offerLast(G);
      this.sessionCache.set(Q, I);
      return G;
    }
    deleteSession(A, B) {
      let Q = this.sessionCache.get(A);
      if (!Q) {
        return;
      }
      if (!Q.contains(B)) {
        return;
      }
      Q.remove(B);
      this.sessionCache.set(A, Q);
    }
    release(A, B) {
      let Q = this.getUrlString(A);
      this.sessionCache.get(Q)?.offerLast(B);
    }
    destroy() {
      for (let [A, B] of this.sessionCache) {
        for (let Q of B) {
          if (!Q.destroyed) {
            Q.destroy();
          }
          B.remove(Q);
        }
        this.sessionCache.delete(A);
      }
    }
    setMaxConcurrentStreams(A) {
      if (A && A <= 0) {
        throw new RangeError("maxConcurrentStreams must be greater than zero.");
      }
      this.config.maxConcurrency = A;
    }
    setDisableConcurrentStreams(A) {
      this.config.disableConcurrency = A;
    }
    getUrlString(A) {
      return A.destination.toString();
    }
  };
  var EV9 = class A {
    constructor(B) {
      this.metadata = {
        handlerProtocol: "h2"
      };
      this.connectionManager = new UV9({});
      this.configProvider = new Promise((Q, Z) => {
        if (typeof B === "function") {
          B().then(G => {
            Q(G || {});
          }).catch(Z);
        } else {
          Q(B || {});
        }
      });
    }
    static {
      j7(this, "NodeHttp2Handler");
    }
    static create(B) {
      if (typeof B?.handle === "function") {
        return B;
      }
      return new A(B);
    }
    destroy() {
      this.connectionManager.destroy();
    }
    async handle(B, {
      abortSignal: Q
    } = {}) {
      if (!this.config) {
        this.config = await this.configProvider;
        this.connectionManager.setDisableConcurrentStreams(this.config.disableConcurrentStreams || false);
        if (this.config.maxConcurrentStreams) {
          this.connectionManager.setMaxConcurrentStreams(this.config.maxConcurrentStreams);
        }
      }
      let {
        requestTimeout: Z,
        disableConcurrentStreams: G
      } = this.config;
      return new Promise((Y, I) => {
        let W = false;
        let J = undefined;
        let X = j7(async b => {
          await J;
          Y(b);
        }, "resolve");
        let F = j7(async b => {
          await J;
          I(b);
        }, "reject");
        if (Q?.aborted) {
          W = true;
          let b = new Error("Request aborted");
          b.name = "AbortError";
          F(b);
          return;
        }
        let {
          hostname: V,
          method: K,
          port: H,
          protocol: z,
          query: D
        } = B;
        let C = "";
        if (B.username != null || B.password != null) {
          let b = B.username ?? "";
          let j = B.password ?? "";
          C = `${b}:${j}@`;
        }
        let w = `${z}//${C}${V}${H ? `:${H}` : ""}`;
        let L = {
          destination: new URL(w)
        };
        let N = this.connectionManager.lease(L, {
          requestTimeout: this.config?.sessionTimeout,
          disableConcurrentStreams: G || false
        });
        let T = j7(b => {
          if (G) {
            this.destroySession(N);
          }
          W = true;
          F(b);
        }, "rejectWithDestroy");
        let M = nzA.buildQueryString(D || {});
        let P = B.path;
        if (M) {
          P += `?${M}`;
        }
        if (B.fragment) {
          P += `#${B.fragment}`;
        }
        let _ = N.request({
          ...B.headers,
          [czA.constants.HTTP2_HEADER_PATH]: P,
          [czA.constants.HTTP2_HEADER_METHOD]: K
        });
        N.ref();
        _.on("response", b => {
          let j = new izA.HttpResponse({
            statusCode: b[":status"] || -1,
            headers: azA(b),
            body: _
          });
          W = true;
          X({
            response: j
          });
          if (G) {
            N.close();
            this.connectionManager.deleteSession(w, N);
          }
        });
        if (Z) {
          _.setTimeout(Z, () => {
            _.close();
            let b = new Error(`Stream timed out because of no activity for ${Z} ms`);
            b.name = "TimeoutError";
            T(b);
          });
        }
        if (Q) {
          let b = j7(() => {
            _.close();
            let j = new Error("Request aborted");
            j.name = "AbortError";
            T(j);
          }, "onAbort");
          if (typeof Q.addEventListener === "function") {
            let j = Q;
            j.addEventListener("abort", b, {
              once: true
            });
            _.once("close", () => j.removeEventListener("abort", b));
          } else {
            Q.onabort = b;
          }
        }
        _.on("frameError", (b, j, l) => {
          T(new Error(`Frame type id ${b} in stream id ${l} has failed with code ${j}.`));
        });
        _.on("error", T);
        _.on("aborted", () => {
          T(new Error(`HTTP/2 stream is abnormally aborted in mid-communication with result code ${_.rstCode}.`));
        });
        _.on("close", () => {
          N.unref();
          if (G) {
            N.destroy();
          }
          if (!W) {
            T(new Error("Unexpected error: http2 request did not get a response"));
          }
        });
        J = oo1(_, B, Z);
      });
    }
    updateHttpClientConfig(B, Q) {
      this.config = undefined;
      this.configProvider = this.configProvider.then(Z => {
        return {
          ...Z,
          [B]: Q
        };
      });
    }
    httpHandlerConfigs() {
      return this.config ?? {};
    }
    destroySession(B) {
      if (!B.destroyed) {
        B.destroy();
      }
    }
  };
  var $V9 = class extends szA.Writable {
    constructor() {
      super(...arguments);
      this.bufferedBytes = [];
    }
    static {
      j7(this, "Collector");
    }
    _write(A, B, Q) {
      this.bufferedBytes.push(A);
      Q();
    }
  };
  var wV9 = j7(A => {
    if (qV9(A)) {
      return tzA(A);
    }
    return new Promise((B, Q) => {
      let Z = new $V9();
      A.pipe(Z);
      A.on("error", G => {
        Z.end();
        Q(G);
      });
      Z.on("error", Q);
      Z.on("finish", function () {
        let G = new Uint8Array(Buffer.concat(this.bufferedBytes));
        B(G);
      });
    });
  }, "streamCollector");
  var qV9 = j7(A => typeof ReadableStream === "function" && A instanceof ReadableStream, "isReadableStreamInstance");
  async function tzA(A) {
    let B = [];
    let Q = A.getReader();
    let Z = false;
    let G = 0;
    while (!Z) {
      let {
        done: W,
        value: J
      } = await Q.read();
      if (J) {
        B.push(J);
        G += J.length;
      }
      Z = W;
    }
    let Y = new Uint8Array(G);
    let I = 0;
    for (let W of B) {
      Y.set(W, I);
      I += W.length;
    }
    return Y;
  }
  j7(tzA, "collectReadableStream");
}