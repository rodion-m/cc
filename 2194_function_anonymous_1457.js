(Bl8, P_2) => {
  var {
    defineProperty: nT1,
    getOwnPropertyDescriptor: O46,
    getOwnPropertyNames: R46
  } = Object;
  var T46 = Object.prototype.hasOwnProperty;
  var aL = (A, B) => nT1(A, "name", {
    value: B,
    configurable: true
  });
  var P46 = (A, B) => {
    for (var Q in B) {
      nT1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var S46 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of R46(B)) {
        if (!T46.call(A, G) && G !== Q) {
          nT1(A, G, {
            get: () => B[G],
            enumerable: !(Z = O46(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var j46 = A => S46(nT1({}, "__esModule", {
    value: true
  }), A);
  var L_2 = {};
  P46(L_2, {
    FetchHttpHandler: () => k46,
    keepAliveSupport: () => iT1,
    streamCollector: () => x46
  });
  P_2.exports = j46(L_2);
  var N_2 = G_2();
  var y46 = K_2();
  function RJ0(A, B) {
    return new Request(A, B);
  }
  aL(RJ0, "createRequest");
  function M_2(A = 0) {
    return new Promise((B, Q) => {
      if (A) {
        setTimeout(() => {
          let Z = new Error(`Request did not complete within ${A} ms`);
          Z.name = "TimeoutError";
          Q(Z);
        }, A);
      }
    });
  }
  aL(M_2, "requestTimeout");
  var iT1 = {
    supported: undefined
  };
  var k46 = class A {
    static {
      aL(this, "FetchHttpHandler");
    }
    static create(B) {
      if (typeof B?.handle === "function") {
        return B;
      }
      return new A(B);
    }
    constructor(B) {
      if (typeof B === "function") {
        this.configProvider = B().then(Q => Q || {});
      } else {
        this.config = B ?? {};
        this.configProvider = Promise.resolve(this.config);
      }
      if (iT1.supported === undefined) {
        iT1.supported = Boolean(typeof Request !== "undefined" && "keepalive" in RJ0("https://[::1]"));
      }
    }
    destroy() {}
    async handle(B, {
      abortSignal: Q
    } = {}) {
      if (!this.config) {
        this.config = await this.configProvider;
      }
      let Z = this.config.requestTimeout;
      let G = this.config.keepAlive === true;
      let Y = this.config.credentials;
      if (Q?.aborted) {
        let w = new Error("Request aborted");
        w.name = "AbortError";
        return Promise.reject(w);
      }
      let I = B.path;
      let W = y46.buildQueryString(B.query || {});
      if (W) {
        I += `?${W}`;
      }
      if (B.fragment) {
        I += `#${B.fragment}`;
      }
      let J = "";
      if (B.username != null || B.password != null) {
        let w = B.username ?? "";
        let L = B.password ?? "";
        J = `${w}:${L}@`;
      }
      let {
        port: X,
        method: F
      } = B;
      let V = `${B.protocol}//${J}${B.hostname}${X ? `:${X}` : ""}${I}`;
      let K = F === "GET" || F === "HEAD" ? undefined : B.body;
      let H = {
        body: K,
        headers: new Headers(B.headers),
        method: F,
        credentials: Y
      };
      if (this.config?.cache) {
        H.cache = this.config.cache;
      }
      if (K) {
        H.duplex = "half";
      }
      if (typeof AbortController !== "undefined") {
        H.signal = Q;
      }
      if (iT1.supported) {
        H.keepalive = G;
      }
      if (typeof this.config.requestInit === "function") {
        Object.assign(H, this.config.requestInit(B));
      }
      let z = aL(() => {}, "removeSignalEventListener");
      let D = RJ0(V, H);
      let C = [fetch(D).then(w => {
        let L = w.headers;
        let N = {};
        for (let M of L.entries()) {
          N[M[0]] = M[1];
        }
        if (w.body == null) {
          return w.blob().then(M => ({
            response: new N_2.HttpResponse({
              headers: N,
              reason: w.statusText,
              statusCode: w.status,
              body: M
            })
          }));
        }
        return {
          response: new N_2.HttpResponse({
            headers: N,
            reason: w.statusText,
            statusCode: w.status,
            body: w.body
          })
        };
      }), M_2(Z)];
      if (Q) {
        C.push(new Promise((w, L) => {
          let N = aL(() => {
            let T = new Error("Request aborted");
            T.name = "AbortError";
            L(T);
          }, "onAbort");
          if (typeof Q.addEventListener === "function") {
            let T = Q;
            T.addEventListener("abort", N, {
              once: true
            });
            z = aL(() => T.removeEventListener("abort", N), "removeSignalEventListener");
          } else {
            Q.onabort = N;
          }
        }));
      }
      return Promise.race(C).finally(z);
    }
    updateHttpClientConfig(B, Q) {
      this.config = undefined;
      this.configProvider = this.configProvider.then(Z => {
        Z[B] = Q;
        return Z;
      });
    }
    httpHandlerConfigs() {
      return this.config ?? {};
    }
  };
  var _46 = q_2();
  var x46 = aL(async A => {
    if (typeof Blob === "function" && A instanceof Blob || A.constructor?.name === "Blob") {
      if (Blob.prototype.arrayBuffer !== undefined) {
        return new Uint8Array(await A.arrayBuffer());
      }
      return O_2(A);
    }
    return R_2(A);
  }, "streamCollector");
  async function O_2(A) {
    let B = await T_2(A);
    let Q = _46.fromBase64(B);
    return new Uint8Array(Q);
  }
  aL(O_2, "collectBlob");
  async function R_2(A) {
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
  aL(R_2, "collectStream");
  function T_2(A) {
    return new Promise((B, Q) => {
      let Z = new FileReader();
      Z.onloadend = () => {
        if (Z.readyState !== 2) {
          return Q(new Error("Reader aborted too early"));
        }
        let G = Z.result ?? "";
        let Y = G.indexOf(",");
        let I = Y > -1 ? Y + 1 : G.length;
        B(G.substring(I));
      };
      Z.onabort = () => Q(new Error("Read aborted"));
      Z.onerror = () => Q(Z.error);
      Z.readAsDataURL(A);
    });
  }
  aL(T_2, "readToBase64");
}