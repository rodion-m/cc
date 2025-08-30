class DQ0 extends OQ4.Agent {
    constructor(A, B) {
      super(B);
      this.options = {
        path: undefined
      };
      this.proxy = typeof A === "string" ? new RQ4.URL(A) : A;
      this.proxyHeaders = B?.headers ?? {};
      d41("Creating new HttpsProxyAgent instance: %o", this.proxy.href);
      let Q = (this.proxy.hostname || this.proxy.host).replace(/^\[|\]$/g, "");
      let Z = this.proxy.port ? parseInt(this.proxy.port, 10) : this.proxy.protocol === "https:" ? 443 : 80;
      this.connectOpts = {
        ALPNProtocols: ["http/1.1"],
        ...(B ? piA(B, "headers") : null),
        host: Q,
        port: Z
      };
    }
    async connect(A, B) {
      let {
        proxy: Q
      } = this;
      if (!B.host) {
        throw new TypeError("No \"host\" provided");
      }
      let Z;
      if (Q.protocol === "https:") {
        d41("Creating `tls.Socket`: %o", this.connectOpts);
        Z = ciA.connect(liA(this.connectOpts));
      } else {
        d41("Creating `net.Socket`: %o", this.connectOpts);
        Z = y$1.connect(this.connectOpts);
      }
      let G = typeof this.proxyHeaders === "function" ? this.proxyHeaders() : {
        ...this.proxyHeaders
      };
      let Y = y$1.isIPv6(B.host) ? `[${B.host}]` : B.host;
      let I = `CONNECT ${Y}:${B.port} HTTP/1.1\r
`;
      if (Q.username || Q.password) {
        let V = `${decodeURIComponent(Q.username)}:${decodeURIComponent(Q.password)}`;
        G["Proxy-Authorization"] = `Basic ${Buffer.from(V).toString("base64")}`;
      }
      G.Host = `${Y}:${B.port}`;
      if (!G["Proxy-Connection"]) {
        G["Proxy-Connection"] = this.keepAlive ? "Keep-Alive" : "close";
      }
      for (let V of Object.keys(G)) {
        I += `${V}: ${G[V]}\r
`;
      }
      let W = TQ4.parseProxyResponse(Z);
      Z.write(`${I}\r
`);
      let {
        connect: J,
        buffered: X
      } = await W;
      A.emit("proxyConnect", J);
      this.emit("proxyConnect", J, A);
      if (J.statusCode === 200) {
        A.once("socket", PQ4);
        if (B.secureEndpoint) {
          d41("Upgrading socket connection to TLS");
          return ciA.connect({
            ...piA(liA(B), "host", "path", "port"),
            socket: Z
          });
        }
        return Z;
      }
      Z.destroy();
      let F = new y$1.Socket({
        writable: false
      });
      F.readable = true;
      A.once("socket", V => {
        d41("Replaying proxy buffer for failed request");
        LQ4.default(V.listenerCount("data") > 0);
        V.push(X);
        V.push(null);
      });
      return F;
    }
  }