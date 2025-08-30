qn2 => {
  Object.defineProperty(qn2, "__esModule", {
    value: true
  });
  qn2.OAuth2Client = qn2.ClientAuthentication = qn2.CertificateFormat = qn2.CodeChallengeMethod = undefined;
  var VE6 = zw();
  var PV0 = X1("querystring");
  var KE6 = X1("stream");
  var HE6 = LV0();
  var SV0 = vt();
  var zE6 = IM();
  var DE6 = TV0();
  var wn2;
  (function (A) {
    A.Plain = "plain";
    A.S256 = "S256";
  })(wn2 || (qn2.CodeChallengeMethod = wn2 = {}));
  var RP;
  (function (A) {
    A.PEM = "PEM";
    A.JWK = "JWK";
  })(RP || (qn2.CertificateFormat = RP = {}));
  var S31;
  (function (A) {
    A.ClientSecretPost = "ClientSecretPost";
    A.ClientSecretBasic = "ClientSecretBasic";
    A.None = "None";
  })(S31 || (qn2.ClientAuthentication = S31 = {}));
  class zV extends zE6.AuthClient {
    constructor(A, B, Q) {
      let Z = A && typeof A === "object" ? A : {
        clientId: A,
        clientSecret: B,
        redirectUri: Q
      };
      super(Z);
      this.certificateCache = {};
      this.certificateExpiry = null;
      this.certificateCacheFormat = RP.PEM;
      this.refreshTokenPromises = new Map();
      this._clientId = Z.clientId;
      this._clientSecret = Z.clientSecret;
      this.redirectUri = Z.redirectUri;
      this.endpoints = {
        tokenInfoUrl: "https://oauth2.googleapis.com/tokeninfo",
        oauth2AuthBaseUrl: "https://accounts.google.com/o/oauth2/v2/auth",
        oauth2TokenUrl: "https://oauth2.googleapis.com/token",
        oauth2RevokeUrl: "https://oauth2.googleapis.com/revoke",
        oauth2FederatedSignonPemCertsUrl: "https://www.googleapis.com/oauth2/v1/certs",
        oauth2FederatedSignonJwkCertsUrl: "https://www.googleapis.com/oauth2/v3/certs",
        oauth2IapPublicKeyUrl: "https://www.gstatic.com/iap/verify/public_key",
        ...Z.endpoints
      };
      this.clientAuthentication = Z.clientAuthentication || S31.ClientSecretPost;
      this.issuers = Z.issuers || ["accounts.google.com", "https://accounts.google.com", this.universeDomain];
    }
    generateAuthUrl(A = {}) {
      if (A.code_challenge_method && !A.code_challenge) {
        throw new Error("If a code_challenge_method is provided, code_challenge must be included.");
      }
      A.response_type = A.response_type || "code";
      A.client_id = A.client_id || this._clientId;
      A.redirect_uri = A.redirect_uri || this.redirectUri;
      if (Array.isArray(A.scope)) {
        A.scope = A.scope.join(" ");
      }
      return this.endpoints.oauth2AuthBaseUrl.toString() + "?" + PV0.stringify(A);
    }
    generateCodeVerifier() {
      throw new Error("generateCodeVerifier is removed, please use generateCodeVerifierAsync instead.");
    }
    async generateCodeVerifierAsync() {
      let A = SV0.createCrypto();
      let Q = A.randomBytesBase64(96).replace(/\+/g, "~").replace(/=/g, "_").replace(/\//g, "-");
      let G = (await A.sha256DigestBase64(Q)).split("=")[0].replace(/\+/g, "-").replace(/\//g, "_");
      return {
        codeVerifier: Q,
        codeChallenge: G
      };
    }
    getToken(A, B) {
      let Q = typeof A === "string" ? {
        code: A
      } : A;
      if (B) {
        this.getTokenAsync(Q).then(Z => B(null, Z.tokens, Z.res), Z => B(Z, null, Z.response));
      } else {
        return this.getTokenAsync(Q);
      }
    }
    async getTokenAsync(A) {
      let B = this.endpoints.oauth2TokenUrl.toString();
      let Q = {
        "Content-Type": "application/x-www-form-urlencoded"
      };
      let Z = {
        client_id: A.client_id || this._clientId,
        code_verifier: A.codeVerifier,
        code: A.code,
        grant_type: "authorization_code",
        redirect_uri: A.redirect_uri || this.redirectUri
      };
      if (this.clientAuthentication === S31.ClientSecretBasic) {
        let I = Buffer.from(`${this._clientId}:${this._clientSecret}`);
        Q.Authorization = `Basic ${I.toString("base64")}`;
      }
      if (this.clientAuthentication === S31.ClientSecretPost) {
        Z.client_secret = this._clientSecret;
      }
      let G = await this.transporter.request({
        ...zV.RETRY_CONFIG,
        method: "POST",
        url: B,
        data: PV0.stringify(Z),
        headers: Q
      });
      let Y = G.data;
      if (G.data && G.data.expires_in) {
        Y.expiry_date = new Date().getTime() + G.data.expires_in * 1000;
        delete Y.expires_in;
      }
      this.emit("tokens", Y);
      return {
        tokens: Y,
        res: G
      };
    }
    async refreshToken(A) {
      if (!A) {
        return this.refreshTokenNoCache(A);
      }
      if (this.refreshTokenPromises.has(A)) {
        return this.refreshTokenPromises.get(A);
      }
      let B = this.refreshTokenNoCache(A).then(Q => {
        this.refreshTokenPromises.delete(A);
        return Q;
      }, Q => {
        this.refreshTokenPromises.delete(A);
        throw Q;
      });
      this.refreshTokenPromises.set(A, B);
      return B;
    }
    async refreshTokenNoCache(A) {
      if (!A) {
        throw new Error("No refresh token is set.");
      }
      let Q = this.endpoints.oauth2TokenUrl.toString();
      let Z = {
        refresh_token: A,
        client_id: this._clientId,
        client_secret: this._clientSecret,
        grant_type: "refresh_token"
      };
      let G;
      try {
        G = await this.transporter.request({
          ...zV.RETRY_CONFIG,
          method: "POST",
          url: Q,
          data: PV0.stringify(Z),
          headers: {
            "Content-Type": "application/x-www-form-urlencoded"
          }
        });
      } catch (I) {
        if (I instanceof VE6.GaxiosError && I.message === "invalid_grant" && I.response?.data && /ReAuth/i.test(I.response.data.error_description)) {
          I.message = JSON.stringify(I.response.data);
        }
        throw I;
      }
      let Y = G.data;
      if (G.data && G.data.expires_in) {
        Y.expiry_date = new Date().getTime() + G.data.expires_in * 1000;
        delete Y.expires_in;
      }
      this.emit("tokens", Y);
      return {
        tokens: Y,
        res: G
      };
    }
    refreshAccessToken(A) {
      if (A) {
        this.refreshAccessTokenAsync().then(B => A(null, B.credentials, B.res), A);
      } else {
        return this.refreshAccessTokenAsync();
      }
    }
    async refreshAccessTokenAsync() {
      let A = await this.refreshToken(this.credentials.refresh_token);
      let B = A.tokens;
      B.refresh_token = this.credentials.refresh_token;
      this.credentials = B;
      return {
        credentials: this.credentials,
        res: A.res
      };
    }
    getAccessToken(A) {
      if (A) {
        this.getAccessTokenAsync().then(B => A(null, B.token, B.res), A);
      } else {
        return this.getAccessTokenAsync();
      }
    }
    async getAccessTokenAsync() {
      if (!this.credentials.access_token || this.isTokenExpiring()) {
        if (!this.credentials.refresh_token) {
          if (this.refreshHandler) {
            let Q = await this.processAndValidateRefreshHandler();
            if (Q?.access_token) {
              this.setCredentials(Q);
              return {
                token: this.credentials.access_token
              };
            }
          } else {
            throw new Error("No refresh token or refresh handler callback is set.");
          }
        }
        let B = await this.refreshAccessTokenAsync();
        if (!B.credentials || B.credentials && !B.credentials.access_token) {
          throw new Error("Could not refresh access token.");
        }
        return {
          token: B.credentials.access_token,
          res: B.res
        };
      } else {
        return {
          token: this.credentials.access_token
        };
      }
    }
    async getRequestHeaders(A) {
      return (await this.getRequestMetadataAsync(A)).headers;
    }
    async getRequestMetadataAsync(A) {
      let B = this.credentials;
      if (!B.access_token && !B.refresh_token && !this.apiKey && !this.refreshHandler) {
        throw new Error("No access, refresh token, API key or refresh handler callback is set.");
      }
      if (B.access_token && !this.isTokenExpiring()) {
        B.token_type = B.token_type || "Bearer";
        let I = {
          Authorization: B.token_type + " " + B.access_token
        };
        return {
          headers: this.addSharedMetadataHeaders(I)
        };
      }
      if (this.refreshHandler) {
        let I = await this.processAndValidateRefreshHandler();
        if (I?.access_token) {
          this.setCredentials(I);
          let W = {
            Authorization: "Bearer " + this.credentials.access_token
          };
          return {
            headers: this.addSharedMetadataHeaders(W)
          };
        }
      }
      if (this.apiKey) {
        return {
          headers: {
            "X-Goog-Api-Key": this.apiKey
          }
        };
      }
      let Q = null;
      let Z = null;
      try {
        Q = await this.refreshToken(B.refresh_token);
        Z = Q.tokens;
      } catch (I) {
        let W = I;
        if (W.response && (W.response.status === 403 || W.response.status === 404)) {
          W.message = `Could not refresh access token: ${W.message}`;
        }
        throw W;
      }
      let G = this.credentials;
      G.token_type = G.token_type || "Bearer";
      Z.refresh_token = G.refresh_token;
      this.credentials = Z;
      let Y = {
        Authorization: G.token_type + " " + Z.access_token
      };
      return {
        headers: this.addSharedMetadataHeaders(Y),
        res: Q.res
      };
    }
    static getRevokeTokenUrl(A) {
      return new zV().getRevokeTokenURL(A).toString();
    }
    getRevokeTokenURL(A) {
      let B = new URL(this.endpoints.oauth2RevokeUrl);
      B.searchParams.append("token", A);
      return B;
    }
    revokeToken(A, B) {
      let Q = {
        ...zV.RETRY_CONFIG,
        url: this.getRevokeTokenURL(A).toString(),
        method: "POST"
      };
      if (B) {
        this.transporter.request(Q).then(Z => B(null, Z), B);
      } else {
        return this.transporter.request(Q);
      }
    }
    revokeCredentials(A) {
      if (A) {
        this.revokeCredentialsAsync().then(B => A(null, B), A);
      } else {
        return this.revokeCredentialsAsync();
      }
    }
    async revokeCredentialsAsync() {
      let A = this.credentials.access_token;
      this.credentials = {};
      if (A) {
        return this.revokeToken(A);
      } else {
        throw new Error("No access token to revoke.");
      }
    }
    request(A, B) {
      if (B) {
        this.requestAsync(A).then(Q => B(null, Q), Q => {
          return B(Q, Q.response);
        });
      } else {
        return this.requestAsync(A);
      }
    }
    async requestAsync(A, B = false) {
      let Q;
      try {
        let Z = await this.getRequestMetadataAsync(A.url);
        A.headers = A.headers || {};
        if (Z.headers && Z.headers["x-goog-user-project"]) {
          A.headers["x-goog-user-project"] = Z.headers["x-goog-user-project"];
        }
        if (Z.headers && Z.headers.Authorization) {
          A.headers.Authorization = Z.headers.Authorization;
        }
        if (this.apiKey) {
          A.headers["X-Goog-Api-Key"] = this.apiKey;
        }
        Q = await this.transporter.request(A);
      } catch (Z) {
        let G = Z.response;
        if (G) {
          let Y = G.status;
          let I = this.credentials && this.credentials.access_token && this.credentials.refresh_token && (!this.credentials.expiry_date || this.forceRefreshOnFailure);
          let W = this.credentials && this.credentials.access_token && !this.credentials.refresh_token && (!this.credentials.expiry_date || this.forceRefreshOnFailure) && this.refreshHandler;
          let J = G.config.data instanceof KE6.Readable;
          let X = Y === 401 || Y === 403;
          if (!B && X && !J && I) {
            await this.refreshAccessTokenAsync();
            return this.requestAsync(A, true);
          } else if (!B && X && !J && W) {
            let F = await this.processAndValidateRefreshHandler();
            if (F?.access_token) {
              this.setCredentials(F);
            }
            return this.requestAsync(A, true);
          }
        }
        throw Z;
      }
      return Q;
    }
    verifyIdToken(A, B) {
      if (B && typeof B !== "function") {
        throw new Error("This method accepts an options object as the first parameter, which includes the idToken, audience, and maxExpiry.");
      }
      if (B) {
        this.verifyIdTokenAsync(A).then(Q => B(null, Q), B);
      } else {
        return this.verifyIdTokenAsync(A);
      }
    }
    async verifyIdTokenAsync(A) {
      if (!A.idToken) {
        throw new Error("The verifyIdToken method requires an ID Token");
      }
      let B = await this.getFederatedSignonCertsAsync();
      return await this.verifySignedJwtWithCertsAsync(A.idToken, B.certs, A.audience, this.issuers, A.maxExpiry);
    }
    async getTokenInfo(A) {
      let {
        data: B
      } = await this.transporter.request({
        ...zV.RETRY_CONFIG,
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Bearer ${A}`
        },
        url: this.endpoints.tokenInfoUrl.toString()
      });
      let Q = Object.assign({
        expiry_date: new Date().getTime() + B.expires_in * 1000,
        scopes: B.scope.split(" ")
      }, B);
      delete Q.expires_in;
      delete Q.scope;
      return Q;
    }
    getFederatedSignonCerts(A) {
      if (A) {
        this.getFederatedSignonCertsAsync().then(B => A(null, B.certs, B.res), A);
      } else {
        return this.getFederatedSignonCertsAsync();
      }
    }
    async getFederatedSignonCertsAsync() {
      let A = new Date().getTime();
      let B = SV0.hasBrowserCrypto() ? RP.JWK : RP.PEM;
      if (this.certificateExpiry && A < this.certificateExpiry.getTime() && this.certificateCacheFormat === B) {
        return {
          certs: this.certificateCache,
          format: B
        };
      }
      let Q;
      let Z;
      switch (B) {
        case RP.PEM:
          Z = this.endpoints.oauth2FederatedSignonPemCertsUrl.toString();
          break;
        case RP.JWK:
          Z = this.endpoints.oauth2FederatedSignonJwkCertsUrl.toString();
          break;
        default:
          throw new Error(`Unsupported certificate format ${B}`);
      }
      try {
        Q = await this.transporter.request({
          ...zV.RETRY_CONFIG,
          url: Z
        });
      } catch (J) {
        if (J instanceof Error) {
          J.message = `Failed to retrieve verification certificates: ${J.message}`;
        }
        throw J;
      }
      let G = Q ? Q.headers["cache-control"] : undefined;
      let Y = -1;
      if (G) {
        let X = new RegExp("max-age=([0-9]*)").exec(G);
        if (X && X.length === 2) {
          Y = Number(X[1]) * 1000;
        }
      }
      let I = {};
      switch (B) {
        case RP.PEM:
          I = Q.data;
          break;
        case RP.JWK:
          for (let J of Q.data.keys) {
            I[J.kid] = J;
          }
          break;
        default:
          throw new Error(`Unsupported certificate format ${B}`);
      }
      let W = new Date();
      this.certificateExpiry = Y === -1 ? null : new Date(W.getTime() + Y);
      this.certificateCache = I;
      this.certificateCacheFormat = B;
      return {
        certs: I,
        format: B,
        res: Q
      };
    }
    getIapPublicKeys(A) {
      if (A) {
        this.getIapPublicKeysAsync().then(B => A(null, B.pubkeys, B.res), A);
      } else {
        return this.getIapPublicKeysAsync();
      }
    }
    async getIapPublicKeysAsync() {
      let A;
      let B = this.endpoints.oauth2IapPublicKeyUrl.toString();
      try {
        A = await this.transporter.request({
          ...zV.RETRY_CONFIG,
          url: B
        });
      } catch (Q) {
        if (Q instanceof Error) {
          Q.message = `Failed to retrieve verification certificates: ${Q.message}`;
        }
        throw Q;
      }
      return {
        pubkeys: A.data,
        res: A
      };
    }
    verifySignedJwtWithCerts() {
      throw new Error("verifySignedJwtWithCerts is removed, please use verifySignedJwtWithCertsAsync instead.");
    }
    async verifySignedJwtWithCertsAsync(A, B, Q, Z, G) {
      let Y = SV0.createCrypto();
      if (!G) {
        G = zV.DEFAULT_MAX_TOKEN_LIFETIME_SECS_;
      }
      let I = A.split(".");
      if (I.length !== 3) {
        throw new Error("Wrong number of segments in token: " + A);
      }
      let W = I[0] + "." + I[1];
      let J = I[2];
      let X;
      let F;
      try {
        X = JSON.parse(Y.decodeBase64StringUtf8(I[0]));
      } catch (L) {
        if (L instanceof Error) {
          L.message = `Can't parse token envelope: ${I[0]}': ${L.message}`;
        }
        throw L;
      }
      if (!X) {
        throw new Error("Can't parse token envelope: " + I[0]);
      }
      try {
        F = JSON.parse(Y.decodeBase64StringUtf8(I[1]));
      } catch (L) {
        if (L instanceof Error) {
          L.message = `Can't parse token payload '${I[0]}`;
        }
        throw L;
      }
      if (!F) {
        throw new Error("Can't parse token payload: " + I[1]);
      }
      if (!Object.prototype.hasOwnProperty.call(B, X.kid)) {
        throw new Error("No pem found for envelope: " + JSON.stringify(X));
      }
      let V = B[X.kid];
      if (X.alg === "ES256") {
        J = HE6.joseToDer(J, "ES256").toString("base64");
      }
      if (!(await Y.verify(V, W, J))) {
        throw new Error("Invalid token signature: " + A);
      }
      if (!F.iat) {
        throw new Error("No issue time in token: " + JSON.stringify(F));
      }
      if (!F.exp) {
        throw new Error("No expiration time in token: " + JSON.stringify(F));
      }
      let H = Number(F.iat);
      if (isNaN(H)) {
        throw new Error("iat field using invalid format");
      }
      let z = Number(F.exp);
      if (isNaN(z)) {
        throw new Error("exp field using invalid format");
      }
      let D = new Date().getTime() / 1000;
      if (z >= D + G) {
        throw new Error("Expiration time too far in future: " + JSON.stringify(F));
      }
      let C = H - zV.CLOCK_SKEW_SECS_;
      let w = z + zV.CLOCK_SKEW_SECS_;
      if (D < C) {
        throw new Error("Token used too early, " + D + " < " + C + ": " + JSON.stringify(F));
      }
      if (D > w) {
        throw new Error("Token used too late, " + D + " > " + w + ": " + JSON.stringify(F));
      }
      if (Z && Z.indexOf(F.iss) < 0) {
        throw new Error("Invalid issuer, expected one of [" + Z + "], but got " + F.iss);
      }
      if (typeof Q !== "undefined" && Q !== null) {
        let L = F.aud;
        let N = false;
        if (Q.constructor === Array) {
          N = Q.indexOf(L) > -1;
        } else {
          N = L === Q;
        }
        if (!N) {
          throw new Error("Wrong recipient, payload audience != requiredAudience");
        }
      }
      return new DE6.LoginTicket(X, F);
    }
    async processAndValidateRefreshHandler() {
      if (this.refreshHandler) {
        let A = await this.refreshHandler();
        if (!A.access_token) {
          throw new Error("No access token is returned by the refreshHandler callback.");
        }
        return A;
      }
      return;
    }
    isTokenExpiring() {
      let A = this.credentials.expiry_date;
      if (A) {
        return A <= new Date().getTime() + this.eagerRefreshThresholdMillis;
      } else {
        return false;
      }
    }
  }
  qn2.OAuth2Client = zV;
  zV.GOOGLE_TOKEN_INFO_URL = "https://oauth2.googleapis.com/tokeninfo";
  zV.CLOCK_SKEW_SECS_ = 300;
  zV.DEFAULT_MAX_TOKEN_LIFETIME_SECS_ = 86400;
}