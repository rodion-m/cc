oEB => {
  Object.defineProperty(oEB, "__esModule", {
    value: true
  });
  oEB.ChannelCredentials = undefined;
  oEB.createCertificateProviderChannelCredentials = S45;
  var gG1 = X1("tls");
  var mx1 = fx1();
  var t$0 = a$0();
  var hx1 = KH();
  var aEB = yM();
  var T45 = I3();
  var P45 = d6();
  function o$0(A, B) {
    if (A && !(A instanceof Buffer)) {
      throw new TypeError(`${B}, if provided, must be a Buffer.`);
    }
  }
  class F11 {
    compose(A) {
      return new ux1(this, A);
    }
    static createSsl(A, B, Q, Z) {
      o$0(A, "Root certificate");
      o$0(B, "Private key");
      o$0(Q, "Certificate chain");
      if (B && !Q) {
        throw new Error("Private key must be given with accompanying certificate chain");
      }
      if (!B && Q) {
        throw new Error("Certificate chain must be given with accompanying private key");
      }
      let Y = gG1.createSecureContext({
        ca: A ?? t$0.getDefaultRootsData() ?? undefined,
        key: B ?? undefined,
        cert: Q ?? undefined,
        ciphers: t$0.CIPHER_SUITES
      });
      return new gx1(Y, Z ?? {});
    }
    static createFromSecureContext(A, B) {
      return new gx1(A, B ?? {});
    }
    static createInsecure() {
      return new e$0();
    }
  }
  oEB.ChannelCredentials = F11;
  class e$0 extends F11 {
    constructor() {
      super();
    }
    compose(A) {
      throw new Error("Cannot compose insecure credentials");
    }
    _isSecure() {
      return false;
    }
    _equals(A) {
      return A instanceof e$0;
    }
    _createSecureConnector(A, B, Q) {
      return {
        connect(Z) {
          return Promise.resolve({
            socket: Z,
            secure: false
          });
        },
        waitForReady: () => {
          return Promise.resolve();
        },
        getCallCredentials: () => {
          return Q ?? mx1.CallCredentials.createEmpty();
        },
        destroy() {}
      };
    }
  }
  function sEB(A, B, Q, Z) {
    let J = {
      secureContext: A
    };
    if (B.checkServerIdentity) {
      J.checkServerIdentity = B.checkServerIdentity;
    }
    if (B.rejectUnauthorized !== undefined) {
      J.rejectUnauthorized = B.rejectUnauthorized;
    }
    J.ALPNProtocols = ["h2"];
    if (Z["grpc.ssl_target_name_override"]) {
      let H = Z["grpc.ssl_target_name_override"];
      let z = J.checkServerIdentity ?? gG1.checkServerIdentity;
      J.checkServerIdentity = (D, C) => {
        return z(H, C);
      };
      J.servername = H;
    } else if ("grpc.http_connect_target" in Z) {
      let H = aEB.getDefaultAuthority(hx1.parseUri(Z["grpc.http_connect_target"]) ?? {
        path: "localhost"
      });
      let z = hx1.splitHostPort(H);
      J.servername = z?.host ?? H;
    }
    if (Z["grpc-node.tls_enable_trace"]) {
      J.enableTrace = true;
    }
    let X = Q;
    if ("grpc.http_connect_target" in Z) {
      let H = hx1.parseUri(Z["grpc.http_connect_target"]);
      if (H) {
        X = H;
      }
    }
    let F = aEB.getDefaultAuthority(X);
    let V = hx1.splitHostPort(F);
    let K = V?.host ?? F;
    J.host = K;
    J.servername = K;
    return J;
  }
  class rEB {
    constructor(A, B) {
      this.connectionOptions = A;
      this.callCredentials = B;
    }
    connect(A) {
      let B = Object.assign({
        socket: A
      }, this.connectionOptions);
      return new Promise((Q, Z) => {
        let G = gG1.connect(B, () => {
          if ((this.connectionOptions.rejectUnauthorized ?? true) && !G.authorized) {
            Z(G.authorizationError);
            return;
          }
          Q({
            socket: G,
            secure: true
          });
        });
        G.on("error", Y => {
          Z(Y);
        });
      });
    }
    waitForReady() {
      return Promise.resolve();
    }
    getCallCredentials() {
      return this.callCredentials;
    }
    destroy() {}
  }
  class gx1 extends F11 {
    constructor(A, B) {
      super();
      this.secureContext = A;
      this.verifyOptions = B;
    }
    _isSecure() {
      return true;
    }
    _equals(A) {
      if (this === A) {
        return true;
      }
      if (A instanceof gx1) {
        return this.secureContext === A.secureContext && this.verifyOptions.checkServerIdentity === A.verifyOptions.checkServerIdentity;
      } else {
        return false;
      }
    }
    _createSecureConnector(A, B, Q) {
      let Z = sEB(this.secureContext, this.verifyOptions, A, B);
      return new rEB(Z, Q ?? mx1.CallCredentials.createEmpty());
    }
  }
  class hG1 extends F11 {
    constructor(A, B, Q) {
      super();
      this.caCertificateProvider = A;
      this.identityCertificateProvider = B;
      this.verifyOptions = Q;
      this.refcount = 0;
      this.latestCaUpdate = undefined;
      this.latestIdentityUpdate = undefined;
      this.caCertificateUpdateListener = this.handleCaCertificateUpdate.bind(this);
      this.identityCertificateUpdateListener = this.handleIdentityCertitificateUpdate.bind(this);
      this.secureContextWatchers = [];
    }
    _isSecure() {
      return true;
    }
    _equals(A) {
      if (this === A) {
        return true;
      }
      if (A instanceof hG1) {
        return this.caCertificateProvider === A.caCertificateProvider && this.identityCertificateProvider === A.identityCertificateProvider && this.verifyOptions?.checkServerIdentity === A.verifyOptions?.checkServerIdentity;
      } else {
        return false;
      }
    }
    ref() {
      var A;
      if (this.refcount === 0) {
        this.caCertificateProvider.addCaCertificateListener(this.caCertificateUpdateListener);
        if ((A = this.identityCertificateProvider) !== null && A !== undefined) {
          A.addIdentityCertificateListener(this.identityCertificateUpdateListener);
        }
      }
      this.refcount += 1;
    }
    unref() {
      var A;
      this.refcount -= 1;
      if (this.refcount === 0) {
        this.caCertificateProvider.removeCaCertificateListener(this.caCertificateUpdateListener);
        if ((A = this.identityCertificateProvider) !== null && A !== undefined) {
          A.removeIdentityCertificateListener(this.identityCertificateUpdateListener);
        }
      }
    }
    _createSecureConnector(A, B, Q) {
      this.ref();
      return new hG1.SecureConnectorImpl(this, A, B, Q ?? mx1.CallCredentials.createEmpty());
    }
    maybeUpdateWatchers() {
      if (this.hasReceivedUpdates()) {
        for (let A of this.secureContextWatchers) {
          A(this.getLatestSecureContext());
        }
        this.secureContextWatchers = [];
      }
    }
    handleCaCertificateUpdate(A) {
      this.latestCaUpdate = A;
      this.maybeUpdateWatchers();
    }
    handleIdentityCertitificateUpdate(A) {
      this.latestIdentityUpdate = A;
      this.maybeUpdateWatchers();
    }
    hasReceivedUpdates() {
      if (this.latestCaUpdate === undefined) {
        return false;
      }
      if (this.identityCertificateProvider && this.latestIdentityUpdate === undefined) {
        return false;
      }
      return true;
    }
    getSecureContext() {
      if (this.hasReceivedUpdates()) {
        return Promise.resolve(this.getLatestSecureContext());
      } else {
        return new Promise(A => {
          this.secureContextWatchers.push(A);
        });
      }
    }
    getLatestSecureContext() {
      if (!this.latestCaUpdate) {
        return null;
      }
      if (this.identityCertificateProvider !== null && !this.latestIdentityUpdate) {
        return null;
      }
      try {
        return gG1.createSecureContext({
          ca: this.latestCaUpdate.caCertificate,
          key: this.latestIdentityUpdate?.privateKey,
          cert: this.latestIdentityUpdate?.certificate,
          ciphers: t$0.CIPHER_SUITES
        });
      } catch (Q) {
        T45.log(P45.LogVerbosity.ERROR, "Failed to createSecureContext with error " + Q.message);
        return null;
      }
    }
  }
  hG1.SecureConnectorImpl = class {
    constructor(A, B, Q, Z) {
      this.parent = A;
      this.channelTarget = B;
      this.options = Q;
      this.callCredentials = Z;
    }
    connect(A) {
      return new Promise((B, Q) => {
        let Z = this.parent.getLatestSecureContext();
        if (!Z) {
          Q(new Error("Failed to load credentials"));
          return;
        }
        if (A.closed) {
          Q(new Error("Socket closed while loading credentials"));
        }
        let G = sEB(Z, this.parent.verifyOptions, this.channelTarget, this.options);
        let Y = Object.assign({
          socket: A
        }, G);
        let I = () => {
          Q(new Error("Socket closed"));
        };
        let W = X => {
          Q(X);
        };
        let J = gG1.connect(Y, () => {
          J.removeListener("close", I);
          J.removeListener("error", W);
          if ((this.parent.verifyOptions.rejectUnauthorized ?? true) && !J.authorized) {
            Q(J.authorizationError);
            return;
          }
          B({
            socket: J,
            secure: true
          });
        });
        J.once("close", I);
        J.once("error", W);
      });
    }
    async waitForReady() {
      await this.parent.getSecureContext();
    }
    getCallCredentials() {
      return this.callCredentials;
    }
    destroy() {
      this.parent.unref();
    }
  };
  function S45(A, B, Q) {
    return new hG1(A, B, Q ?? {});
  }
  class ux1 extends F11 {
    constructor(A, B) {
      super();
      this.channelCredentials = A;
      this.callCredentials = B;
      if (!A._isSecure()) {
        throw new Error("Cannot compose insecure credentials");
      }
    }
    compose(A) {
      let B = this.callCredentials.compose(A);
      return new ux1(this.channelCredentials, B);
    }
    _isSecure() {
      return true;
    }
    _equals(A) {
      if (this === A) {
        return true;
      }
      if (A instanceof ux1) {
        return this.channelCredentials._equals(A.channelCredentials) && this.callCredentials._equals(A.callCredentials);
      } else {
        return false;
      }
    }
    _createSecureConnector(A, B, Q) {
      let Z = this.callCredentials.compose(Q ?? mx1.CallCredentials.createEmpty());
      return this.channelCredentials._createSecureConnector(A, B, Z);
    }
  }
}