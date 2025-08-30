(dl8, Lf2) => {
  var {
    create: k36,
    defineProperty: A31,
    getOwnPropertyDescriptor: _36,
    getOwnPropertyNames: x36,
    getPrototypeOf: v36
  } = Object;
  var b36 = Object.prototype.hasOwnProperty;
  var hW = (A, B) => A31(A, "name", {
    value: B,
    configurable: true
  });
  var f36 = (A, B) => {
    for (var Q in B) {
      A31(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var Vf2 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of x36(B)) {
        if (!b36.call(A, G) && G !== Q) {
          A31(A, G, {
            get: () => B[G],
            enumerable: !(Z = _36(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var h36 = (A, B, Q) => {
    Q = A != null ? k36(v36(A)) : {};
    return Vf2(B || !A || !A.__esModule ? A31(Q, "default", {
      value: A,
      enumerable: true
    }) : Q, A);
  };
  var g36 = A => Vf2(A31({}, "__esModule", {
    value: true
  }), A);
  var Kf2 = {};
  f36(Kf2, {
    DEFAULT_REQUEST_TIMEOUT: () => l36,
    NodeHttp2Handler: () => s36,
    NodeHttpHandler: () => p36,
    streamCollector: () => o36
  });
  Lf2.exports = g36(Kf2);
  var Hf2 = SJ0();
  var zf2 = Jf2();
  var IX0 = X1("http");
  var WX0 = X1("https");
  var u36 = ["ECONNRESET", "EPIPE", "ETIMEDOUT"];
  var Df2 = hW(A => {
    let B = {};
    for (let Q of Object.keys(A)) {
      let Z = A[Q];
      B[Q] = Array.isArray(Z) ? Z.join(",") : Z;
    }
    return B;
  }, "getTransformedHeaders");
  var m36 = hW((A, B, Q = 0) => {
    if (!Q) {
      return;
    }
    let Z = setTimeout(() => {
      A.destroy();
      B(Object.assign(new Error(`Socket timed out without establishing a connection within ${Q} ms`), {
        name: "TimeoutError"
      }));
    }, Q);
    A.on("socket", G => {
      if (G.connecting) {
        G.on("connect", () => {
          clearTimeout(Z);
        });
      } else {
        clearTimeout(Z);
      }
    });
  }, "setConnectionTimeout");
  var d36 = hW((A, {
    keepAlive: B,
    keepAliveMsecs: Q
  }) => {
    if (B !== true) {
      return;
    }
    A.on("socket", Z => {
      Z.setKeepAlive(B, Q || 0);
    });
  }, "setSocketKeepAlive");
  var c36 = hW((A, B, Q = 0) => {
    A.setTimeout(Q, () => {
      A.destroy();
      B(Object.assign(new Error(`Connection timed out after ${Q} ms`), {
        name: "TimeoutError"
      }));
    });
  }, "setSocketTimeout");
  var Cf2 = X1("stream");
  var Xf2 = 1000;
  async function JX0(A, B, Q = Xf2) {
    let Z = B.headers ?? {};
    let G = Z.Expect || Z.expect;
    let Y = -1;
    let I = false;
    if (G === "100-continue") {
      await Promise.race([new Promise(W => {
        Y = Number(setTimeout(W, Math.max(Xf2, Q)));
      }), new Promise(W => {
        A.on("continue", () => {
          clearTimeout(Y);
          W();
        });
        A.on("error", () => {
          I = true;
          clearTimeout(Y);
          W();
        });
      })]);
    }
    if (!I) {
      Uf2(A, B.body);
    }
  }
  hW(JX0, "writeRequestBody");
  function Uf2(A, B) {
    if (B instanceof Cf2.Readable) {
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
  hW(Uf2, "writeBody");
  var l36 = 0;
  var Ef2 = class A {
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
    static create(B) {
      if (typeof (B == null ? undefined : B.handle) === "function") {
        return B;
      }
      return new A(B);
    }
    static checkSocketUsage(B, Q) {
      var Z;
      var G;
      let {
        sockets: Y,
        requests: I,
        maxSockets: W
      } = B;
      if (typeof W !== "number" || W === Infinity) {
        return Q;
      }
      let J = 15000;
      if (Date.now() - J < Q) {
        return Q;
      }
      if (Y && I) {
        for (let X in Y) {
          let F = ((Z = Y[X]) == null ? undefined : Z.length) ?? 0;
          let V = ((G = I[X]) == null ? undefined : G.length) ?? 0;
          if (F >= W && V >= W * 2) {
            console.warn("@smithy/node-http-handler:WARN", `socket usage at capacity=${F} and ${V} additional requests are enqueued.`, "See https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/node-configuring-maxsockets.html", "or increase socketAcquisitionWarningTimeout=(millis) in the NodeHttpHandler config.");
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
        httpAgent: Y,
        httpsAgent: I
      } = B || {};
      let W = true;
      let J = 50;
      return {
        connectionTimeout: Z,
        requestTimeout: Q ?? G,
        httpAgent: (() => {
          if (Y instanceof IX0.Agent || typeof (Y == null ? undefined : Y.destroy) === "function") {
            return Y;
          }
          return new IX0.Agent({
            keepAlive: true,
            maxSockets: 50,
            ...Y
          });
        })(),
        httpsAgent: (() => {
          if (I instanceof WX0.Agent || typeof (I == null ? undefined : I.destroy) === "function") {
            return I;
          }
          return new WX0.Agent({
            keepAlive: true,
            maxSockets: 50,
            ...I
          });
        })()
      };
    }
    destroy() {
      var B;
      var Q;
      var Z;
      var G;
      if ((Q = (B = this.config) == null ? undefined : B.httpAgent) != null) {
        Q.destroy();
      }
      if ((G = (Z = this.config) == null ? undefined : Z.httpsAgent) != null) {
        G.destroy();
      }
    }
    async handle(B, {
      abortSignal: Q
    } = {}) {
      if (!this.config) {
        this.config = await this.configProvider;
      }
      let Z;
      return new Promise((G, Y) => {
        let I = undefined;
        let W = hW(async L => {
          await I;
          clearTimeout(Z);
          G(L);
        }, "resolve");
        let J = hW(async L => {
          await I;
          Y(L);
        }, "reject");
        if (!this.config) {
          throw new Error("Node HTTP request handler config is not resolved");
        }
        if (Q == null ? undefined : Q.aborted) {
          let L = new Error("Request aborted");
          L.name = "AbortError";
          J(L);
          return;
        }
        let X = B.protocol === "https:";
        let F = X ? this.config.httpsAgent : this.config.httpAgent;
        Z = setTimeout(() => {
          this.socketWarningTimestamp = A.checkSocketUsage(F, this.socketWarningTimestamp);
        }, this.config.socketAcquisitionWarningTimeout ?? (this.config.requestTimeout ?? 2000) + (this.config.connectionTimeout ?? 1000));
        let V = zf2.buildQueryString(B.query || {});
        let K = undefined;
        if (B.username != null || B.password != null) {
          let L = B.username ?? "";
          let N = B.password ?? "";
          K = `${L}:${N}`;
        }
        let H = B.path;
        if (V) {
          H += `?${V}`;
        }
        if (B.fragment) {
          H += `#${B.fragment}`;
        }
        let z = {
          headers: B.headers,
          host: B.hostname,
          method: B.method,
          path: H,
          port: B.port,
          agent: F,
          auth: K
        };
        let C = (X ? WX0.request : IX0.request)(z, L => {
          let N = new Hf2.HttpResponse({
            statusCode: L.statusCode || -1,
            reason: L.statusMessage,
            headers: Df2(L.headers),
            body: L
          });
          W({
            response: N
          });
        });
        C.on("error", L => {
          if (u36.includes(L.code)) {
            J(Object.assign(L, {
              name: "TimeoutError"
            }));
          } else {
            J(L);
          }
        });
        m36(C, J, this.config.connectionTimeout);
        c36(C, J, this.config.requestTimeout);
        if (Q) {
          Q.onabort = () => {
            C.abort();
            let L = new Error("Request aborted");
            L.name = "AbortError";
            J(L);
          };
        }
        let w = z.agent;
        if (typeof w === "object" && "keepAlive" in w) {
          d36(C, {
            keepAlive: w.keepAlive,
            keepAliveMsecs: w.keepAliveMsecs
          });
        }
        I = JX0(C, B, this.config.requestTimeout).catch(Y);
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
  hW(Ef2, "NodeHttpHandler");
  var p36 = Ef2;
  var Ff2 = X1("http2");
  var i36 = h36(X1("http2"));
  var $f2 = class A {
    constructor(B) {
      this.sessions = [];
      this.sessions = B ?? [];
    }
    poll() {
      if (this.sessions.length > 0) {
        return this.sessions.shift();
      }
    }
    offerLast(B) {
      this.sessions.push(B);
    }
    contains(B) {
      return this.sessions.includes(B);
    }
    remove(B) {
      this.sessions = this.sessions.filter(Q => Q !== B);
    }
    [Symbol.iterator]() {
      return this.sessions[Symbol.iterator]();
    }
    destroy(B) {
      for (let Q of this.sessions) {
        if (Q === B) {
          if (!Q.destroyed) {
            Q.destroy();
          }
        }
      }
    }
  };
  hW($f2, "NodeHttp2ConnectionPool");
  var n36 = $f2;
  var wf2 = class A {
    constructor(B) {
      this.sessionCache = new Map();
      this.config = B;
      if (this.config.maxConcurrency && this.config.maxConcurrency <= 0) {
        throw new RangeError("maxConcurrency must be greater than zero.");
      }
    }
    lease(B, Q) {
      let Z = this.getUrlString(B);
      let G = this.sessionCache.get(Z);
      if (G) {
        let J = G.poll();
        if (J && !this.config.disableConcurrency) {
          return J;
        }
      }
      let Y = i36.default.connect(Z);
      if (this.config.maxConcurrency) {
        Y.settings({
          maxConcurrentStreams: this.config.maxConcurrency
        }, J => {
          if (J) {
            throw new Error("Fail to set maxConcurrentStreams to " + this.config.maxConcurrency + "when creating new session for " + B.destination.toString());
          }
        });
      }
      Y.unref();
      let I = hW(() => {
        Y.destroy();
        this.deleteSession(Z, Y);
      }, "destroySessionCb");
      Y.on("goaway", I);
      Y.on("error", I);
      Y.on("frameError", I);
      Y.on("close", () => this.deleteSession(Z, Y));
      if (Q.requestTimeout) {
        Y.setTimeout(Q.requestTimeout, I);
      }
      let W = this.sessionCache.get(Z) || new n36();
      W.offerLast(Y);
      this.sessionCache.set(Z, W);
      return Y;
    }
    deleteSession(B, Q) {
      let Z = this.sessionCache.get(B);
      if (!Z) {
        return;
      }
      if (!Z.contains(Q)) {
        return;
      }
      Z.remove(Q);
      this.sessionCache.set(B, Z);
    }
    release(B, Q) {
      var Z;
      let G = this.getUrlString(B);
      if ((Z = this.sessionCache.get(G)) != null) {
        Z.offerLast(Q);
      }
    }
    destroy() {
      for (let [B, Q] of this.sessionCache) {
        for (let Z of Q) {
          if (!Z.destroyed) {
            Z.destroy();
          }
          Q.remove(Z);
        }
        this.sessionCache.delete(B);
      }
    }
    setMaxConcurrentStreams(B) {
      if (this.config.maxConcurrency && this.config.maxConcurrency <= 0) {
        throw new RangeError("maxConcurrentStreams must be greater than zero.");
      }
      this.config.maxConcurrency = B;
    }
    setDisableConcurrentStreams(B) {
      this.config.disableConcurrency = B;
    }
    getUrlString(B) {
      return B.destination.toString();
    }
  };
  hW(wf2, "NodeHttp2ConnectionManager");
  var a36 = wf2;
  var qf2 = class A {
    constructor(B) {
      this.metadata = {
        handlerProtocol: "h2"
      };
      this.connectionManager = new a36({});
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
    static create(B) {
      if (typeof (B == null ? undefined : B.handle) === "function") {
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
        var W;
        let J = false;
        let X = undefined;
        let F = hW(async j => {
          await X;
          Y(j);
        }, "resolve");
        let V = hW(async j => {
          await X;
          I(j);
        }, "reject");
        if (Q == null ? undefined : Q.aborted) {
          J = true;
          let j = new Error("Request aborted");
          j.name = "AbortError";
          V(j);
          return;
        }
        let {
          hostname: K,
          method: H,
          port: z,
          protocol: D,
          query: C
        } = B;
        let w = "";
        if (B.username != null || B.password != null) {
          let j = B.username ?? "";
          let l = B.password ?? "";
          w = `${j}:${l}@`;
        }
        let L = `${D}//${w}${K}${z ? `:${z}` : ""}`;
        let N = {
          destination: new URL(L)
        };
        let T = this.connectionManager.lease(N, {
          requestTimeout: (W = this.config) == null ? undefined : W.sessionTimeout,
          disableConcurrentStreams: G || false
        });
        let M = hW(j => {
          if (G) {
            this.destroySession(T);
          }
          J = true;
          V(j);
        }, "rejectWithDestroy");
        let P = zf2.buildQueryString(C || {});
        let _ = B.path;
        if (P) {
          _ += `?${P}`;
        }
        if (B.fragment) {
          _ += `#${B.fragment}`;
        }
        let b = T.request({
          ...B.headers,
          [Ff2.constants.HTTP2_HEADER_PATH]: _,
          [Ff2.constants.HTTP2_HEADER_METHOD]: H
        });
        T.ref();
        b.on("response", j => {
          let l = new Hf2.HttpResponse({
            statusCode: j[":status"] || -1,
            headers: Df2(j),
            body: b
          });
          J = true;
          F({
            response: l
          });
          if (G) {
            T.close();
            this.connectionManager.deleteSession(L, T);
          }
        });
        if (Z) {
          b.setTimeout(Z, () => {
            b.close();
            let j = new Error(`Stream timed out because of no activity for ${Z} ms`);
            j.name = "TimeoutError";
            M(j);
          });
        }
        if (Q) {
          Q.onabort = () => {
            b.close();
            let j = new Error("Request aborted");
            j.name = "AbortError";
            M(j);
          };
        }
        b.on("frameError", (j, l, u) => {
          M(new Error(`Frame type id ${j} in stream id ${u} has failed with code ${l}.`));
        });
        b.on("error", M);
        b.on("aborted", () => {
          M(new Error(`HTTP/2 stream is abnormally aborted in mid-communication with result code ${b.rstCode}.`));
        });
        b.on("close", () => {
          T.unref();
          if (G) {
            T.destroy();
          }
          if (!J) {
            M(new Error("Unexpected error: http2 request did not get a response"));
          }
        });
        X = JX0(b, B, Z);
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
  hW(qf2, "NodeHttp2Handler");
  var s36 = qf2;
  var Nf2 = class A extends Cf2.Writable {
    constructor() {
      super(...arguments);
      this.bufferedBytes = [];
    }
    _write(B, Q, Z) {
      this.bufferedBytes.push(B);
      Z();
    }
  };
  hW(Nf2, "Collector");
  var r36 = Nf2;
  var o36 = hW(A => new Promise((B, Q) => {
    let Z = new r36();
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
  }), "streamCollector");
}