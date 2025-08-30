KF => {
  var jC6 = KF && KF.__createBinding || (Object.create ? function (A, B, Q, Z = Q) {
    var G = Object.getOwnPropertyDescriptor(B, Q);
    if (!G || ("get" in G ? !B.__esModule : G.writable || G.configurable)) {
      G = {
        enumerable: true,
        get: function () {
          return B[Q];
        }
      };
    }
    Object.defineProperty(A, Z, G);
  } : function (A, B, Q, Z = Q) {
    A[Z] = B[Q];
  });
  var yC6 = KF && KF.__setModuleDefault || (Object.create ? function (A, B) {
    Object.defineProperty(A, "default", {
      enumerable: true,
      value: B
    });
  } : function (A, B) {
    A.default = B;
  });
  var kC6 = KF && KF.__importStar || function (A) {
    if (A && A.__esModule) {
      return A;
    }
    var B = {};
    if (A != null) {
      for (var Q in A) {
        if (Q !== "default" && Object.prototype.hasOwnProperty.call(A, Q)) {
          jC6(B, A, Q);
        }
      }
    }
    yC6(B, A);
    return B;
  };
  var fu = KF && KF.__classPrivateFieldGet || function (A, B, Q, Z) {
    if (Q === "a" && !Z) {
      throw new TypeError("Private accessor was defined without a getter");
    }
    if (typeof B === "function" ? A !== B || !Z : !B.has(A)) {
      throw new TypeError("Cannot read private member from an object whose class did not declare it");
    }
    if (Q === "m") {
      return Z;
    } else if (Q === "a") {
      return Z.call(A);
    } else if (Z) {
      return Z.value;
    } else {
      return B.get(A);
    }
  };
  var _C6 = KF && KF.__classPrivateFieldSet || function (A, B, Q, Z, G) {
    if (Z === "m") {
      throw new TypeError("Private method is not writable");
    }
    if (Z === "a" && !G) {
      throw new TypeError("Private accessor was defined without a setter");
    }
    if (typeof B === "function" ? A !== B || !G : !B.has(A)) {
      throw new TypeError("Cannot write private member to an object whose class did not declare it");
    }
    if (Z === "a") {
      G.call(A, Q);
    } else if (G) {
      G.value = Q;
    } else {
      B.set(A, Q);
    }
    return Q;
  };
  var Bj1 = KF && KF.__importDefault || function (A) {
    if (A && A.__esModule) {
      return A;
    } else {
      return {
        default: A
      };
    }
  };
  var _t;
  var bu;
  var rp2;
  var Qi2;
  var Zi2;
  var Gi2;
  var eS1;
  var op2;
  Object.defineProperty(KF, "__esModule", {
    value: true
  });
  KF.Gaxios = undefined;
  var xC6 = Bj1(PF0());
  var vC6 = X1("https");
  var bC6 = Bj1(xp2());
  var fC6 = Bj1(X1("querystring"));
  var hC6 = Bj1(bp2());
  var tp2 = X1("url");
  var Aj1 = IV0();
  var gC6 = ip2();
  var ep2 = X1("stream");
  var uC6 = u91();
  var Ai2 = WV0();
  var mC6 = cC6() ? window.fetch : bC6.default;
  function dC6() {
    return typeof window !== "undefined" && !!window;
  }
  function cC6() {
    return dC6() && !!window.fetch;
  }
  function lC6() {
    return typeof Buffer !== "undefined";
  }
  function Bi2(A, B) {
    return !!Yi2(A, B);
  }
  function Yi2(A, B) {
    B = B.toLowerCase();
    for (let Q of Object.keys(A?.headers || {})) {
      if (B === Q.toLowerCase()) {
        return A.headers[Q];
      }
    }
    return;
  }
  class JV0 {
    constructor(A) {
      _t.add(this);
      this.agentCache = new Map();
      this.defaults = A || {};
      this.interceptors = {
        request: new Ai2.GaxiosInterceptorManager(),
        response: new Ai2.GaxiosInterceptorManager()
      };
    }
    async request(A = {}) {
      A = await fu(this, _t, "m", Gi2).call(this, A);
      A = await fu(this, _t, "m", Qi2).call(this, A);
      return fu(this, _t, "m", Zi2).call(this, this._request(A));
    }
    async _defaultAdapter(A) {
      let Q = await (A.fetchImplementation || mC6)(A.url, A);
      let Z = await this.getResponseData(A, Q);
      return this.translateResponse(A, Q, Z);
    }
    async _request(A = {}) {
      try {
        let Q;
        if (A.adapter) {
          Q = await A.adapter(A, this._defaultAdapter.bind(this));
        } else {
          Q = await this._defaultAdapter(A);
        }
        if (!A.validateStatus(Q.status)) {
          if (A.responseType === "stream") {
            let Z = "";
            await new Promise(G => {
              (Q?.data).on("data", Y => {
                Z += Y;
              });
              (Q?.data).on("end", G);
            });
            Q.data = Z;
          }
          throw new Aj1.GaxiosError(`Request failed with status code ${Q.status}`, A, Q);
        }
        return Q;
      } catch (Q) {
        let Z = Q instanceof Aj1.GaxiosError ? Q : new Aj1.GaxiosError(Q.message, A, undefined, Q);
        let {
          shouldRetry: G,
          config: Y
        } = await gC6.getRetryConfig(Z);
        if (G && Y) {
          Z.config.retryConfig.currentRetryAttempt = Y.retryConfig.currentRetryAttempt;
          A.retryConfig = Z.config?.retryConfig;
          return this._request(A);
        }
        throw Z;
      }
    }
    async getResponseData(A, B) {
      switch (A.responseType) {
        case "stream":
          return B.body;
        case "json":
          {
            let Q = await B.text();
            try {
              Q = JSON.parse(Q);
            } catch (Z) {}
            return Q;
          }
        case "arraybuffer":
          return B.arrayBuffer();
        case "blob":
          return B.blob();
        case "text":
          return B.text();
        default:
          return this.getResponseDataFromContentType(B);
      }
    }
    validateStatus(A) {
      return A >= 200 && A < 300;
    }
    paramsSerializer(A) {
      return fC6.default.stringify(A);
    }
    translateResponse(A, B, Q) {
      let Z = {};
      B.headers.forEach((G, Y) => {
        Z[Y] = G;
      });
      return {
        config: A,
        data: Q,
        headers: Z,
        status: B.status,
        statusText: B.statusText,
        request: {
          responseURL: B.url
        }
      };
    }
    async getResponseDataFromContentType(A) {
      let B = A.headers.get("Content-Type");
      if (B === null) {
        return A.text();
      }
      B = B.toLowerCase();
      if (B.includes("application/json")) {
        let Q = await A.text();
        try {
          Q = JSON.parse(Q);
        } catch (Z) {}
        return Q;
      } else if (B.match(/^text\//)) {
        return A.text();
      } else {
        return A.blob();
      }
    }
    async *getMultipartRequest(A, B) {
      let Q = `--${B}--`;
      for (let Z of A) {
        let G = Z.headers["Content-Type"] || "application/octet-stream";
        yield `--${B}\r
Content-Type: ${G}\r
\r
`;
        if (typeof Z.content === "string") {
          yield Z.content;
        } else {
          yield* Z.content;
        }
        yield `\r
`;
      }
      yield Q;
    }
  }
  KF.Gaxios = JV0;
  bu = JV0;
  _t = new WeakSet();
  rp2 = function A(B, Q = []) {
    var G;
    let Y = new tp2.URL(B);
    let I = [...Q];
    let W = ((G = process.env.NO_PROXY ?? process.env.no_proxy) === null || G === undefined ? undefined : G.split(",")) || [];
    for (let J of W) {
      I.push(J.trim());
    }
    for (let J of I) {
      if (J instanceof RegExp) {
        if (J.test(Y.toString())) {
          return false;
        }
      } else if (J instanceof tp2.URL) {
        if (J.origin === Y.origin) {
          return false;
        }
      } else if (J.startsWith("*.") || J.startsWith(".")) {
        let X = J.replace(/^\*\./, ".");
        if (Y.hostname.endsWith(X)) {
          return false;
        }
      } else if (J === Y.origin || J === Y.hostname || J === Y.href) {
        return false;
      }
    }
    return true;
  };
  Qi2 = async function A(B) {
    let Q = Promise.resolve(B);
    for (let Z of this.interceptors.request.values()) {
      if (Z) {
        Q = Q.then(Z.resolved, Z.rejected);
      }
    }
    return Q;
  };
  Zi2 = async function A(B) {
    let Q = Promise.resolve(B);
    for (let Z of this.interceptors.response.values()) {
      if (Z) {
        Q = Q.then(Z.resolved, Z.rejected);
      }
    }
    return Q;
  };
  Gi2 = async function A(B) {
    let I = xC6.default(true, {}, this.defaults, B);
    if (!I.url) {
      throw new Error("URL is required.");
    }
    let W = I.baseUrl || I.baseURL;
    if (W) {
      I.url = W.toString() + I.url;
    }
    I.paramsSerializer = I.paramsSerializer || this.paramsSerializer;
    if (I.params && Object.keys(I.params).length > 0) {
      let F = I.paramsSerializer(I.params);
      if (F.startsWith("?")) {
        F = F.slice(1);
      }
      let V = I.url.toString().includes("?") ? "&" : "?";
      I.url = I.url + V + F;
    }
    if (typeof B.maxContentLength === "number") {
      I.size = B.maxContentLength;
    }
    if (typeof B.maxRedirects === "number") {
      I.follow = B.maxRedirects;
    }
    I.headers = I.headers || {};
    if (I.multipart === undefined && I.data) {
      let F = typeof FormData === "undefined" ? false : I?.data instanceof FormData;
      if (hC6.default.readable(I.data)) {
        I.body = I.data;
      } else if (lC6() && Buffer.isBuffer(I.data)) {
        I.body = I.data;
        if (!Bi2(I, "Content-Type")) {
          I.headers["Content-Type"] = "application/json";
        }
      } else if (typeof I.data === "object") {
        if (!F) {
          if (Yi2(I, "content-type") === "application/x-www-form-urlencoded") {
            I.body = I.paramsSerializer(I.data);
          } else {
            if (!Bi2(I, "Content-Type")) {
              I.headers["Content-Type"] = "application/json";
            }
            I.body = JSON.stringify(I.data);
          }
        }
      } else {
        I.body = I.data;
      }
    } else if (I.multipart && I.multipart.length > 0) {
      let F = uC6.v4();
      I.headers["Content-Type"] = `multipart/related; boundary=${F}`;
      let V = new ep2.PassThrough();
      I.body = V;
      ep2.pipeline(this.getMultipartRequest(I.multipart, F), V, () => {});
    }
    I.validateStatus = I.validateStatus || this.validateStatus;
    I.responseType = I.responseType || "unknown";
    if (!I.headers.Accept && I.responseType === "json") {
      I.headers.Accept = "application/json";
    }
    I.method = I.method || "GET";
    let J = I.proxy || process?.env?.HTTPS_PROXY || process?.env?.https_proxy || process?.env?.HTTP_PROXY || process?.env?.http_proxy;
    let X = fu(this, _t, "m", rp2).call(this, I.url, I.noProxy);
    if (I.agent) ;else if (J && X) {
      let F = await fu(bu, bu, "m", op2).call(bu);
      if (this.agentCache.has(J)) {
        I.agent = this.agentCache.get(J);
      } else {
        I.agent = new F(J, {
          cert: I.cert,
          key: I.key
        });
        this.agentCache.set(J, I.agent);
      }
    } else if (I.cert && I.key) {
      if (this.agentCache.has(I.key)) {
        I.agent = this.agentCache.get(I.key);
      } else {
        I.agent = new vC6.Agent({
          cert: I.cert,
          key: I.key
        });
        this.agentCache.set(I.key, I.agent);
      }
    }
    if (typeof I.errorRedactor !== "function" && I.errorRedactor !== false) {
      I.errorRedactor = Aj1.defaultErrorRedactor;
    }
    return I;
  };
  op2 = async function A() {
    _C6(this, bu, fu(this, bu, "f", eS1) || (await Promise.resolve().then(() => kC6(CQ0()))).HttpsProxyAgent, "f", eS1);
    return fu(this, bu, "f", eS1);
  };
  eS1 = {
    value: undefined
  };
}