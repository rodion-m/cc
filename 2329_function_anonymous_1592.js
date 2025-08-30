Hx => {
  var Ew = Hx && Hx.__classPrivateFieldGet || function (A, B, Q, Z) {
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
  var Xa2 = Hx && Hx.__classPrivateFieldSet || function (A, B, Q, Z, G) {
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
  var $w;
  var dt;
  var mV0;
  var Fa2;
  var Va2;
  var dV0;
  var cV0;
  var Ka2;
  Object.defineProperty(Hx, "__esModule", {
    value: true
  });
  Hx.GoogleToken = undefined;
  var Ha2 = X1("fs");
  var C$6 = zw();
  var U$6 = uV0();
  var E$6 = X1("path");
  var $$6 = X1("util");
  var za2 = Ha2.readFile ? $$6.promisify(Ha2.readFile) : async () => {
    throw new ct("use key rather than keyFile.", "MISSING_CREDENTIALS");
  };
  var Da2 = "https://www.googleapis.com/oauth2/v4/token";
  var w$6 = "https://accounts.google.com/o/oauth2/revoke?token=";
  class ct extends Error {
    constructor(A, B) {
      super(A);
      this.code = B;
    }
  }
  class Ca2 {
    get accessToken() {
      if (this.rawToken) {
        return this.rawToken.access_token;
      } else {
        return undefined;
      }
    }
    get idToken() {
      if (this.rawToken) {
        return this.rawToken.id_token;
      } else {
        return undefined;
      }
    }
    get tokenType() {
      if (this.rawToken) {
        return this.rawToken.token_type;
      } else {
        return undefined;
      }
    }
    get refreshToken() {
      if (this.rawToken) {
        return this.rawToken.refresh_token;
      } else {
        return undefined;
      }
    }
    constructor(A) {
      $w.add(this);
      this.transporter = {
        request: B => C$6.request(B)
      };
      dt.set(this, undefined);
      Ew(this, $w, "m", cV0).call(this, A);
    }
    hasExpired() {
      let A = new Date().getTime();
      if (this.rawToken && this.expiresAt) {
        return A >= this.expiresAt;
      } else {
        return true;
      }
    }
    isTokenExpiring() {
      let B = new Date().getTime();
      let Q = this.eagerRefreshThresholdMillis ?? 0;
      if (this.rawToken && this.expiresAt) {
        return this.expiresAt <= B + Q;
      } else {
        return true;
      }
    }
    getToken(A, B = {}) {
      if (typeof A === "object") {
        B = A;
        A = undefined;
      }
      B = Object.assign({
        forceRefresh: false
      }, B);
      if (A) {
        let Q = A;
        Ew(this, $w, "m", mV0).call(this, B).then(Z => Q(null, Z), A);
        return;
      }
      return Ew(this, $w, "m", mV0).call(this, B);
    }
    async getCredentials(A) {
      switch (E$6.extname(A)) {
        case ".json":
          {
            let Q = await za2(A, "utf8");
            let Z = JSON.parse(Q);
            let G = Z.private_key;
            let Y = Z.client_email;
            if (!G || !Y) {
              throw new ct("private_key and client_email are required.", "MISSING_CREDENTIALS");
            }
            return {
              privateKey: G,
              clientEmail: Y
            };
          }
        case ".der":
        case ".crt":
        case ".pem":
          return {
            privateKey: await za2(A, "utf8")
          };
        case ".p12":
        case ".pfx":
          throw new ct("*.p12 certificates are not supported after v6.1.2. Consider utilizing *.json format or converting *.p12 to *.pem using the OpenSSL CLI.", "UNKNOWN_CERTIFICATE_TYPE");
        default:
          throw new ct("Unknown certificate type. Type is determined based on file extension. Current supported extensions are *.json, and *.pem.", "UNKNOWN_CERTIFICATE_TYPE");
      }
    }
    revokeToken(A) {
      if (A) {
        Ew(this, $w, "m", dV0).call(this).then(() => A(), A);
        return;
      }
      return Ew(this, $w, "m", dV0).call(this);
    }
  }
  Hx.GoogleToken = Ca2;
  dt = new WeakMap();
  $w = new WeakSet();
  mV0 = async function A(B) {
    if (Ew(this, dt, "f") && !B.forceRefresh) {
      return Ew(this, dt, "f");
    }
    try {
      return await Xa2(this, dt, Ew(this, $w, "m", Fa2).call(this, B), "f");
    } finally {
      Xa2(this, dt, undefined, "f");
    }
  };
  Fa2 = async function A(B) {
    if (this.isTokenExpiring() === false && B.forceRefresh === false) {
      return Promise.resolve(this.rawToken);
    }
    if (!this.key && !this.keyFile) {
      throw new Error("No key or keyFile set.");
    }
    if (!this.key && this.keyFile) {
      let Q = await this.getCredentials(this.keyFile);
      this.key = Q.privateKey;
      this.iss = Q.clientEmail || this.iss;
      if (!Q.clientEmail) {
        Ew(this, $w, "m", Va2).call(this);
      }
    }
    return Ew(this, $w, "m", Ka2).call(this);
  };
  Va2 = function A() {
    if (!this.iss) {
      throw new ct("email is required.", "MISSING_CREDENTIALS");
    }
  };
  dV0 = async function A() {
    if (!this.accessToken) {
      throw new Error("No token to revoke.");
    }
    let B = w$6 + this.accessToken;
    await this.transporter.request({
      url: B,
      retry: true
    });
    Ew(this, $w, "m", cV0).call(this, {
      email: this.iss,
      sub: this.sub,
      key: this.key,
      keyFile: this.keyFile,
      scope: this.scope,
      additionalClaims: this.additionalClaims
    });
  };
  cV0 = function A(B = {}) {
    this.keyFile = B.keyFile;
    this.key = B.key;
    this.rawToken = undefined;
    this.iss = B.email || B.iss;
    this.sub = B.sub;
    this.additionalClaims = B.additionalClaims;
    if (typeof B.scope === "object") {
      this.scope = B.scope.join(" ");
    } else {
      this.scope = B.scope;
    }
    this.eagerRefreshThresholdMillis = B.eagerRefreshThresholdMillis;
    if (B.transporter) {
      this.transporter = B.transporter;
    }
  };
  Ka2 = async function A() {
    let Z = Math.floor(new Date().getTime() / 1000);
    let G = this.additionalClaims || {};
    let Y = Object.assign({
      iss: this.iss,
      scope: this.scope,
      aud: Da2,
      exp: Z + 3600,
      iat: Z,
      sub: this.sub
    }, G);
    let I = U$6.sign({
      header: {
        alg: "RS256"
      },
      payload: Y,
      secret: this.key
    });
    try {
      let W = await this.transporter.request({
        method: "POST",
        url: Da2,
        data: {
          grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
          assertion: I
        },
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        responseType: "json",
        retryConfig: {
          httpMethodsToRetry: ["POST"]
        }
      });
      this.rawToken = W.data;
      this.expiresAt = W.data.expires_in === null || W.data.expires_in === undefined ? undefined : (Z + W.data.expires_in) * 1000;
      return this.rawToken;
    } catch (W) {
      this.rawToken = undefined;
      this.tokenExpires = undefined;
      let J = W.response && W.response?.data ? W.response?.data : {};
      if (J.error) {
        let X = J.error_description ? `: ${J.error_description}` : "";
        W.message = `${J.error}${X}`;
      }
      throw W;
    }
  };
}