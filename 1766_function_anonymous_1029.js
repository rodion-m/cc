vC => {
  var qQ4 = vC && vC.__createBinding || (Object.create ? function (A, B, Q, Z = Q) {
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
  var NQ4 = vC && vC.__setModuleDefault || (Object.create ? function (A, B) {
    Object.defineProperty(A, "default", {
      enumerable: true,
      value: B
    });
  } : function (A, B) {
    A.default = B;
  });
  var iiA = vC && vC.__importStar || function (A) {
    if (A && A.__esModule) {
      return A;
    }
    var B = {};
    if (A != null) {
      for (var Q in A) {
        if (Q !== "default" && Object.prototype.hasOwnProperty.call(A, Q)) {
          qQ4(B, A, Q);
        }
      }
    }
    NQ4(B, A);
    return B;
  };
  var niA = vC && vC.__importDefault || function (A) {
    if (A && A.__esModule) {
      return A;
    } else {
      return {
        default: A
      };
    }
  };
  Object.defineProperty(vC, "__esModule", {
    value: true
  });
  vC.HttpsProxyAgent = undefined;
  var y$1 = iiA(X1("net"));
  var ciA = iiA(X1("tls"));
  var LQ4 = niA(X1("assert"));
  var MQ4 = niA(K21());
  var OQ4 = miA();
  var RQ4 = X1("url");
  var TQ4 = diA();
  var d41 = MQ4.default("https-proxy-agent");
  var liA = A => {
    if (A.servername === undefined && A.host && !y$1.isIP(A.host)) {
      return {
        ...A,
        servername: A.host
      };
    }
    return A;
  };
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
  DQ0.protocols = ["http", "https"];
  vC.HttpsProxyAgent = DQ0;
  function PQ4(A) {
    A.resume();
  }
  function piA(A, ...B) {
    let Q = {};
    let Z;
    for (Z in A) {
      if (!B.includes(Z)) {
        Q[Z] = A[Z];
      }
    }
    return Q;
  }
}