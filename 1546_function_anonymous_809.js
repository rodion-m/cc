(dF8, jDA) => {
  var {
    defineProperty: cD1,
    getOwnPropertyDescriptor: IK9,
    getOwnPropertyNames: WK9
  } = Object;
  var JK9 = Object.prototype.hasOwnProperty;
  var RN = (A, B) => cD1(A, "name", {
    value: B,
    configurable: true
  });
  var XK9 = (A, B) => {
    for (var Q in B) {
      cD1(A, Q, {
        get: B[Q],
        enumerable: true
      });
    }
  };
  var FK9 = (A, B, Q, Z) => {
    if (B && typeof B === "object" || typeof B === "function") {
      for (let G of WK9(B)) {
        if (!JK9.call(A, G) && G !== Q) {
          cD1(A, G, {
            get: () => B[G],
            enumerable: !(Z = IK9(B, G)) || Z.enumerable
          });
        }
      }
    }
    return A;
  };
  var VK9 = A => FK9(cD1({}, "__esModule", {
    value: true
  }), A);
  var ODA = {};
  XK9(ODA, {
    FetchHttpHandler: () => HK9,
    keepAliveSupport: () => dD1,
    streamCollector: () => DK9
  });
  jDA.exports = VK9(ODA);
  var MDA = DDA();
  var KK9 = LDA();
  function At1(A, B) {
    return new Request(A, B);
  }
  RN(At1, "createRequest");
  function RDA(A = 0) {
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
  RN(RDA, "requestTimeout");
  var dD1 = {
    supported: undefined
  };
  var HK9 = class A {
    static {
      RN(this, "FetchHttpHandler");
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
      if (dD1.supported === undefined) {
        dD1.supported = Boolean(typeof Request !== "undefined" && "keepalive" in At1("https://[::1]"));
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
      let W = KK9.buildQueryString(B.query || {});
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
      if (dD1.supported) {
        H.keepalive = G;
      }
      if (typeof this.config.requestInit === "function") {
        Object.assign(H, this.config.requestInit(B));
      }
      let z = RN(() => {}, "removeSignalEventListener");
      let D = At1(V, H);
      let C = [fetch(D).then(w => {
        let L = w.headers;
        let N = {};
        for (let M of L.entries()) {
          N[M[0]] = M[1];
        }
        if (w.body == null) {
          return w.blob().then(M => ({
            response: new MDA.HttpResponse({
              headers: N,
              reason: w.statusText,
              statusCode: w.status,
              body: M
            })
          }));
        }
        return {
          response: new MDA.HttpResponse({
            headers: N,
            reason: w.statusText,
            statusCode: w.status,
            body: w.body
          })
        };
      }), RDA(Z)];
      if (Q) {
        C.push(new Promise((w, L) => {
          let N = RN(() => {
            let T = new Error("Request aborted");
            T.name = "AbortError";
            L(T);
          }, "onAbort");
          if (typeof Q.addEventListener === "function") {
            let T = Q;
            T.addEventListener("abort", N, {
              once: true
            });
            z = RN(() => T.removeEventListener("abort", N), "removeSignalEventListener");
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
  var zK9 = An();
  var DK9 = RN(async A => {
    if (typeof Blob === "function" && A instanceof Blob || A.constructor?.name === "Blob") {
      if (Blob.prototype.arrayBuffer !== undefined) {
        return new Uint8Array(await A.arrayBuffer());
      }
      return TDA(A);
    }
    return PDA(A);
  }, "streamCollector");
  async function TDA(A) {
    let B = await SDA(A);
    let Q = zK9.fromBase64(B);
    return new Uint8Array(Q);
  }
  RN(TDA, "collectBlob");
  async function PDA(A) {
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
  RN(PDA, "collectStream");
  function SDA(A) {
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
  RN(SDA, "readToBase64");
}