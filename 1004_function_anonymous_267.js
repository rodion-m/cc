Si0 => {
  var {
    _nullishCoalesce: cOQ,
    _optionalChain: lOQ
  } = EA();
  Object.defineProperty(Si0, "__esModule", {
    value: true
  });
  var EB1 = X1("net");
  var Ti0 = X1("tls");
  var pOQ = X1("url");
  var iOQ = EA();
  var nOQ = Mi0();
  var aOQ = Ri0();
  function $B1(...A) {
    iOQ.logger.log("[https-proxy-agent]", ...A);
  }
  class Jp1 extends nOQ.Agent {
    static __initStatic() {
      this.protocols = ["http", "https"];
    }
    constructor(A, B) {
      super(B);
      this.options = {};
      this.proxy = typeof A === "string" ? new pOQ.URL(A) : A;
      this.proxyHeaders = cOQ(lOQ([B, "optionalAccess", G => G.headers]), () => ({}));
      $B1("Creating new HttpsProxyAgent instance: %o", this.proxy.href);
      let Q = (this.proxy.hostname || this.proxy.host).replace(/^\[|\]$/g, "");
      let Z = this.proxy.port ? parseInt(this.proxy.port, 10) : this.proxy.protocol === "https:" ? 443 : 80;
      this.connectOpts = {
        ALPNProtocols: ["http/1.1"],
        ...(B ? Pi0(B, "headers") : null),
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
        $B1("Creating `tls.Socket`: %o", this.connectOpts);
        let V = this.connectOpts.servername || this.connectOpts.host;
        Z = Ti0.connect({
          ...this.connectOpts,
          servername: V && EB1.isIP(V) ? undefined : V
        });
      } else {
        $B1("Creating `net.Socket`: %o", this.connectOpts);
        Z = EB1.connect(this.connectOpts);
      }
      let G = typeof this.proxyHeaders === "function" ? this.proxyHeaders() : {
        ...this.proxyHeaders
      };
      let Y = EB1.isIPv6(B.host) ? `[${B.host}]` : B.host;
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
      let W = aOQ.parseProxyResponse(Z);
      Z.write(`${I}\r
`);
      let {
        connect: J,
        buffered: X
      } = await W;
      A.emit("proxyConnect", J);
      this.emit("proxyConnect", J, A);
      if (J.statusCode === 200) {
        A.once("socket", sOQ);
        if (B.secureEndpoint) {
          $B1("Upgrading socket connection to TLS");
          let V = B.servername || B.host;
          return Ti0.connect({
            ...Pi0(B, "host", "path", "port"),
            socket: Z,
            servername: EB1.isIP(V) ? undefined : V
          });
        }
        return Z;
      }
      Z.destroy();
      let F = new EB1.Socket({
        writable: false
      });
      F.readable = true;
      A.once("socket", V => {
        $B1("Replaying proxy buffer for failed request");
        V.push(X);
        V.push(null);
      });
      return F;
    }
  }
  Jp1.__initStatic();
  function sOQ(A) {
    A.resume();
  }
  function Pi0(A, ...B) {
    let Q = {};
    let Z;
    for (Z in A) {
      if (!B.includes(Z)) {
        Q[Z] = A[Z];
      }
    }
    return Q;
  }
  Si0.HttpsProxyAgent = Jp1;
}