($$8, rrA) => {
  var {
    kProxy: c74,
    kClose: l74,
    kDestroy: p74,
    kInterceptors: i74
  } = VZ();
  var {
    URL: D61
  } = X1("node:url");
  var n74 = ta();
  var a74 = oa();
  var s74 = va();
  var {
    InvalidArgumentError: $w1,
    RequestAbortedError: r74,
    SecureProxyConnectionError: o74
  } = E8();
  var irA = i41();
  var Uw1 = Symbol("proxy agent");
  var Ew1 = Symbol("proxy client");
  var C61 = Symbol("proxy headers");
  var y90 = Symbol("request tls settings");
  var nrA = Symbol("proxy tls settings");
  var arA = Symbol("connect endpoint function");
  function t74(A) {
    if (A === "https:") {
      return 443;
    } else {
      return 80;
    }
  }
  function e74(A, B) {
    return new a74(A, B);
  }
  var A34 = () => {};
  class srA extends s74 {
    constructor(A) {
      super();
      if (!A || typeof A === "object" && !(A instanceof D61) && !A.uri) {
        throw new $w1("Proxy uri is mandatory");
      }
      let {
        clientFactory: B = e74
      } = A;
      if (typeof B !== "function") {
        throw new $w1("Proxy opts.clientFactory must be a function.");
      }
      let Q = this.#A(A);
      let {
        href: Z,
        origin: G,
        port: Y,
        protocol: I,
        username: W,
        password: J,
        hostname: X
      } = Q;
      this[c74] = {
        uri: Z,
        protocol: I
      };
      this[i74] = A.interceptors?.ProxyAgent && Array.isArray(A.interceptors.ProxyAgent) ? A.interceptors.ProxyAgent : [];
      this[y90] = A.requestTls;
      this[nrA] = A.proxyTls;
      this[C61] = A.headers || {};
      if (A.auth && A.token) {
        throw new $w1("opts.auth cannot be used in combination with opts.token");
      } else if (A.auth) {
        this[C61]["proxy-authorization"] = `Basic ${A.auth}`;
      } else if (A.token) {
        this[C61]["proxy-authorization"] = A.token;
      } else if (W && J) {
        this[C61]["proxy-authorization"] = `Basic ${Buffer.from(`${decodeURIComponent(W)}:${decodeURIComponent(J)}`).toString("base64")}`;
      }
      let F = irA({
        ...A.proxyTls
      });
      this[arA] = irA({
        ...A.requestTls
      });
      this[Ew1] = B(Q, {
        connect: F
      });
      this[Uw1] = new n74({
        ...A,
        connect: async (V, K) => {
          let H = V.host;
          if (!V.port) {
            H += `:${t74(V.protocol)}`;
          }
          try {
            let {
              socket: z,
              statusCode: D
            } = await this[Ew1].connect({
              origin: G,
              port: Y,
              path: H,
              signal: V.signal,
              headers: {
                ...this[C61],
                host: V.host
              },
              servername: this[nrA]?.servername || X
            });
            if (D !== 200) {
              z.on("error", A34).destroy();
              K(new r74(`Proxy response (${D}) !== 200 when HTTP Tunneling`));
            }
            if (V.protocol !== "https:") {
              K(null, z);
              return;
            }
            let C;
            if (this[y90]) {
              C = this[y90].servername;
            } else {
              C = V.servername;
            }
            this[arA]({
              ...V,
              servername: C,
              httpSocket: z
            }, K);
          } catch (z) {
            if (z.code === "ERR_TLS_CERT_ALTNAME_INVALID") {
              K(new o74(z));
            } else {
              K(z);
            }
          }
        }
      });
    }
    dispatch(A, B) {
      let Q = B34(A.headers);
      Q34(Q);
      if (Q && !("host" in Q) && !("Host" in Q)) {
        let {
          host: Z
        } = new D61(A.origin);
        Q.host = Z;
      }
      return this[Uw1].dispatch({
        ...A,
        headers: Q
      }, B);
    }
    #A(A) {
      if (typeof A === "string") {
        return new D61(A);
      } else if (A instanceof D61) {
        return A;
      } else {
        return new D61(A.uri);
      }
    }
    async [l74]() {
      await this[Uw1].close();
      await this[Ew1].close();
    }
    async [p74]() {
      await this[Uw1].destroy();
      await this[Ew1].destroy();
    }
  }
  function B34(A) {
    if (Array.isArray(A)) {
      let B = {};
      for (let Q = 0; Q < A.length; Q += 2) {
        B[A[Q]] = A[Q + 1];
      }
      return B;
    }
    return A;
  }
  function Q34(A) {
    if (A && Object.keys(A).find(Q => Q.toLowerCase() === "proxy-authorization")) {
      throw new $w1("Proxy-Authorization should be sent in ProxyAgent constructor");
    }
  }
  rrA.exports = srA;
}