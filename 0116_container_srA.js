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