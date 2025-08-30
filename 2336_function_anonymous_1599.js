uW => {
  var eV0 = uW && uW.__classPrivateFieldGet || function (A, B, Q, Z) {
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
  var ba2 = uW && uW.__classPrivateFieldSet || function (A, B, Q, Z, G) {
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
  var AK0;
  var lt;
  var ha2;
  Object.defineProperty(uW, "__esModule", {
    value: true
  });
  uW.BaseExternalAccountClient = uW.DEFAULT_UNIVERSE = uW.CLOUD_RESOURCE_MANAGER = uW.EXTERNAL_ACCOUNT_TYPE = uW.EXPIRATION_TIME_OFFSET = undefined;
  var h$6 = X1("stream");
  var g$6 = IM();
  var u$6 = tV0();
  var fa2 = Kx();
  var m$6 = "urn:ietf:params:oauth:grant-type:token-exchange";
  var d$6 = "urn:ietf:params:oauth:token-type:access_token";
  var BK0 = "https://www.googleapis.com/auth/cloud-platform";
  var c$6 = 3600;
  uW.EXPIRATION_TIME_OFFSET = 300000;
  uW.EXTERNAL_ACCOUNT_TYPE = "external_account";
  uW.CLOUD_RESOURCE_MANAGER = "https://cloudresourcemanager.googleapis.com/v1/projects/";
  var l$6 = "//iam\\.googleapis\\.com/locations/[^/]+/workforcePools/[^/]+/providers/.+";
  var p$6 = "https://sts.{universeDomain}/v1/token";
  var i$6 = wV0();
  var n$6 = IM();
  Object.defineProperty(uW, "DEFAULT_UNIVERSE", {
    enumerable: true,
    get: function () {
      return n$6.DEFAULT_UNIVERSE;
    }
  });
  class wj1 extends g$6.AuthClient {
    constructor(A, B) {
      super({
        ...A,
        ...B
      });
      AK0.add(this);
      lt.set(this, null);
      let Z = fa2.originalOrCamelOptions(A);
      let G = Z.get("type");
      if (G && G !== uW.EXTERNAL_ACCOUNT_TYPE) {
        throw new Error(`Expected "${uW.EXTERNAL_ACCOUNT_TYPE}" type but received "${A.type}"`);
      }
      let Y = Z.get("client_id");
      let I = Z.get("client_secret");
      let W = Z.get("token_url") ?? p$6.replace("{universeDomain}", this.universeDomain);
      let J = Z.get("subject_token_type");
      let X = Z.get("workforce_pool_user_project");
      let F = Z.get("service_account_impersonation_url");
      let V = Z.get("service_account_impersonation");
      let K = fa2.originalOrCamelOptions(V).get("token_lifetime_seconds");
      this.cloudResourceManagerURL = new URL(Z.get("cloud_resource_manager_url") || `https://cloudresourcemanager.${this.universeDomain}/v1/projects/`);
      if (Y) {
        this.clientAuth = {
          confidentialClientType: "basic",
          clientId: Y,
          clientSecret: I
        };
      }
      this.stsCredential = new u$6.StsCredentials(W, this.clientAuth);
      this.scopes = Z.get("scopes") || [BK0];
      this.cachedAccessToken = null;
      this.audience = Z.get("audience");
      this.subjectTokenType = J;
      this.workforcePoolUserProject = X;
      let H = new RegExp(l$6);
      if (this.workforcePoolUserProject && !this.audience.match(H)) {
        throw new Error("workforcePoolUserProject should not be set for non-workforce pool credentials.");
      }
      this.serviceAccountImpersonationUrl = F;
      this.serviceAccountImpersonationLifetime = K;
      if (this.serviceAccountImpersonationLifetime) {
        this.configLifetimeRequested = true;
      } else {
        this.configLifetimeRequested = false;
        this.serviceAccountImpersonationLifetime = c$6;
      }
      this.projectNumber = this.getProjectNumber(this.audience);
      this.supplierContext = {
        audience: this.audience,
        subjectTokenType: this.subjectTokenType,
        transporter: this.transporter
      };
    }
    getServiceAccountEmail() {
      if (this.serviceAccountImpersonationUrl) {
        if (this.serviceAccountImpersonationUrl.length > 256) {
          throw new RangeError(`URL is too long: ${this.serviceAccountImpersonationUrl}`);
        }
        let Q = /serviceAccounts\/(?<email>[^:]+):generateAccessToken$/.exec(this.serviceAccountImpersonationUrl);
        return Q?.groups?.email || null;
      }
      return null;
    }
    setCredentials(A) {
      super.setCredentials(A);
      this.cachedAccessToken = A;
    }
    async getAccessToken() {
      if (!this.cachedAccessToken || this.isExpired(this.cachedAccessToken)) {
        await this.refreshAccessTokenAsync();
      }
      return {
        token: this.cachedAccessToken.access_token,
        res: this.cachedAccessToken.res
      };
    }
    async getRequestHeaders() {
      let B = {
        Authorization: `Bearer ${(await this.getAccessToken()).token}`
      };
      return this.addSharedMetadataHeaders(B);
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
    async getProjectId() {
      let A = this.projectNumber || this.workforcePoolUserProject;
      if (this.projectId) {
        return this.projectId;
      } else if (A) {
        let B = await this.getRequestHeaders();
        let Q = await this.transporter.request({
          ...wj1.RETRY_CONFIG,
          headers: B,
          url: `${this.cloudResourceManagerURL.toString()}${A}`,
          responseType: "json"
        });
        this.projectId = Q.data.projectId;
        return this.projectId;
      }
      return null;
    }
    async requestAsync(A, B = false) {
      let Q;
      try {
        let Z = await this.getRequestHeaders();
        A.headers = A.headers || {};
        if (Z && Z["x-goog-user-project"]) {
          A.headers["x-goog-user-project"] = Z["x-goog-user-project"];
        }
        if (Z && Z.Authorization) {
          A.headers.Authorization = Z.Authorization;
        }
        Q = await this.transporter.request(A);
      } catch (Z) {
        let G = Z.response;
        if (G) {
          let Y = G.status;
          let I = G.config.data instanceof h$6.Readable;
          if (!B && (Y === 401 || Y === 403) && !I && this.forceRefreshOnFailure) {
            await this.refreshAccessTokenAsync();
            return await this.requestAsync(A, true);
          }
        }
        throw Z;
      }
      return Q;
    }
    async refreshAccessTokenAsync() {
      ba2(this, lt, eV0(this, lt, "f") || eV0(this, AK0, "m", ha2).call(this), "f");
      try {
        return await eV0(this, lt, "f");
      } finally {
        ba2(this, lt, null, "f");
      }
    }
    getProjectNumber(A) {
      let B = A.match(/\/projects\/([^/]+)/);
      if (!B) {
        return null;
      }
      return B[1];
    }
    async getImpersonatedAccessToken(A) {
      let B = {
        ...wj1.RETRY_CONFIG,
        url: this.serviceAccountImpersonationUrl,
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${A}`
        },
        data: {
          scope: this.getScopesArray(),
          lifetime: this.serviceAccountImpersonationLifetime + "s"
        },
        responseType: "json"
      };
      let Q = await this.transporter.request(B);
      let Z = Q.data;
      return {
        access_token: Z.accessToken,
        expiry_date: new Date(Z.expireTime).getTime(),
        res: Q
      };
    }
    isExpired(A) {
      let B = new Date().getTime();
      if (A.expiry_date) {
        return B >= A.expiry_date - this.eagerRefreshThresholdMillis;
      } else {
        return false;
      }
    }
    getScopesArray() {
      if (typeof this.scopes === "string") {
        return [this.scopes];
      }
      return this.scopes || [BK0];
    }
    getMetricsHeaderValue() {
      let A = process.version.replace(/^v/, "");
      let B = this.serviceAccountImpersonationUrl !== undefined;
      let Q = this.credentialSourceType ? this.credentialSourceType : "unknown";
      return `gl-node/${A} auth/${i$6.version} google-byoid-sdk source/${Q} sa-impersonation/${B} config-lifetime/${this.configLifetimeRequested}`;
    }
  }
  uW.BaseExternalAccountClient = wj1;
  lt = new WeakMap();
  AK0 = new WeakSet();
  ha2 = async function A() {
    let B = await this.retrieveSubjectToken();
    let Q = {
      grantType: m$6,
      audience: this.audience,
      requestedTokenType: d$6,
      subjectToken: B,
      subjectTokenType: this.subjectTokenType,
      scope: this.serviceAccountImpersonationUrl ? [BK0] : this.getScopesArray()
    };
    let Z = !this.clientAuth && this.workforcePoolUserProject ? {
      userProject: this.workforcePoolUserProject
    } : undefined;
    let G = {
      "x-goog-api-client": this.getMetricsHeaderValue()
    };
    let Y = await this.stsCredential.exchangeToken(Q, G, Z);
    if (this.serviceAccountImpersonationUrl) {
      this.cachedAccessToken = await this.getImpersonatedAccessToken(Y.access_token);
    } else if (Y.expires_in) {
      this.cachedAccessToken = {
        access_token: Y.access_token,
        expiry_date: new Date().getTime() + Y.expires_in * 1000,
        res: Y.res
      };
    } else {
      this.cachedAccessToken = {
        access_token: Y.access_token,
        res: Y.res
      };
    }
    this.credentials = {};
    Object.assign(this.credentials, this.cachedAccessToken);
    delete this.credentials.res;
    this.emit("tokens", {
      refresh_token: null,
      expiry_date: this.cachedAccessToken.expiry_date,
      access_token: this.cachedAccessToken.access_token,
      token_type: "Bearer",
      id_token: null
    });
    return this.cachedAccessToken;
  };
}