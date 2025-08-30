BX => {
  var Dx = BX && BX.__classPrivateFieldGet || function (A, B, Q, Z) {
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
  var Ts2 = BX && BX.__classPrivateFieldSet || function (A, B, Q, Z, G) {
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
  var Cx;
  var st;
  var rt;
  var ys2;
  Object.defineProperty(BX, "__esModule", {
    value: true
  });
  BX.GoogleAuth = BX.GoogleAuthExceptionMessages = BX.CLOUD_SDK_CLIENT_ID = undefined;
  var _w6 = X1("child_process");
  var g31 = X1("fs");
  var f31 = R31();
  var xw6 = X1("os");
  var PK0 = X1("path");
  var vw6 = vt();
  var bw6 = P31();
  var fw6 = jV0();
  var hw6 = yV0();
  var gw6 = kV0();
  var nt = nV0();
  var Ps2 = aV0();
  var at = sV0();
  var uw6 = OK0();
  var h31 = zx();
  var TK0 = IM();
  var Ss2 = Rs2();
  var js2 = Kx();
  BX.CLOUD_SDK_CLIENT_ID = "764086051850-6qr4p6gpi6hn506pt8ejuq83di341hur.apps.googleusercontent.com";
  BX.GoogleAuthExceptionMessages = {
    API_KEY_WITH_CREDENTIALS: "API Keys and Credentials are mutually exclusive authentication methods and cannot be used together.",
    NO_PROJECT_ID_FOUND: `Unable to detect a Project Id in the current environment. 
To learn more about authentication and Google APIs, visit: 
https://cloud.google.com/docs/authentication/getting-started`,
    NO_CREDENTIALS_FOUND: `Unable to find credentials in current environment. 
To learn more about authentication and Google APIs, visit: 
https://cloud.google.com/docs/authentication/getting-started`,
    NO_ADC_FOUND: "Could not load the default credentials. Browse to https://cloud.google.com/docs/authentication/getting-started for more information.",
    NO_UNIVERSE_DOMAIN_FOUND: `Unable to detect a Universe Domain in the current environment.
To learn more about Universe Domain retrieval, visit: 
https://cloud.google.com/compute/docs/metadata/predefined-metadata-keys`
  };
  class SK0 {
    get isGCE() {
      return this.checkIsGCE;
    }
    constructor(A = {}) {
      Cx.add(this);
      this.checkIsGCE = undefined;
      this.jsonContent = null;
      this.cachedCredential = null;
      st.set(this, null);
      this.clientOptions = {};
      this._cachedProjectId = A.projectId || null;
      this.cachedCredential = A.authClient || null;
      this.keyFilename = A.keyFilename || A.keyFile;
      this.scopes = A.scopes;
      this.clientOptions = A.clientOptions || {};
      this.jsonContent = A.credentials || null;
      this.apiKey = A.apiKey || this.clientOptions.apiKey || null;
      if (this.apiKey && (this.jsonContent || this.clientOptions.credentials)) {
        throw new RangeError(BX.GoogleAuthExceptionMessages.API_KEY_WITH_CREDENTIALS);
      }
      if (A.universeDomain) {
        this.clientOptions.universeDomain = A.universeDomain;
      }
    }
    setGapicJWTValues(A) {
      A.defaultServicePath = this.defaultServicePath;
      A.useJWTAccessWithScope = this.useJWTAccessWithScope;
      A.defaultScopes = this.defaultScopes;
    }
    getProjectId(A) {
      if (A) {
        this.getProjectIdAsync().then(B => A(null, B), A);
      } else {
        return this.getProjectIdAsync();
      }
    }
    async getProjectIdOptional() {
      try {
        return await this.getProjectId();
      } catch (A) {
        if (A instanceof Error && A.message === BX.GoogleAuthExceptionMessages.NO_PROJECT_ID_FOUND) {
          return null;
        } else {
          throw A;
        }
      }
    }
    async findAndCacheProjectId() {
      let A = null;
      A ||= await this.getProductionProjectId();
      A ||= await this.getFileProjectId();
      A ||= await this.getDefaultServiceProjectId();
      A ||= await this.getGCEProjectId();
      A ||= await this.getExternalAccountClientProjectId();
      if (A) {
        this._cachedProjectId = A;
        return A;
      } else {
        throw new Error(BX.GoogleAuthExceptionMessages.NO_PROJECT_ID_FOUND);
      }
    }
    async getProjectIdAsync() {
      if (this._cachedProjectId) {
        return this._cachedProjectId;
      }
      if (!this._findProjectIdPromise) {
        this._findProjectIdPromise = this.findAndCacheProjectId();
      }
      return this._findProjectIdPromise;
    }
    async getUniverseDomainFromMetadataServer() {
      let B;
      try {
        B = await f31.universe("universe-domain");
        B ||= TK0.DEFAULT_UNIVERSE;
      } catch (Q) {
        if (Q && Q?.response?.status === 404) {
          B = TK0.DEFAULT_UNIVERSE;
        } else {
          throw Q;
        }
      }
      return B;
    }
    async getUniverseDomain() {
      let A = js2.originalOrCamelOptions(this.clientOptions).get("universe_domain");
      try {
        if (A === null || A === undefined) {
          A = (await this.getClient()).universeDomain;
        }
      } catch (B) {
        if (A === null || A === undefined) {
          A = TK0.DEFAULT_UNIVERSE;
        }
      }
      return A;
    }
    getAnyScopes() {
      return this.scopes || this.defaultScopes;
    }
    getApplicationDefault(A = {}, B) {
      let Q;
      if (typeof A === "function") {
        B = A;
      } else {
        Q = A;
      }
      if (B) {
        this.getApplicationDefaultAsync(Q).then(Z => B(null, Z.credential, Z.projectId), B);
      } else {
        return this.getApplicationDefaultAsync(Q);
      }
    }
    async getApplicationDefaultAsync(A = {}) {
      if (this.cachedCredential) {
        return await Dx(this, Cx, "m", rt).call(this, this.cachedCredential, null);
      }
      let B;
      B = await this._tryGetApplicationCredentialsFromEnvironmentVariable(A);
      if (B) {
        if (B instanceof nt.JWT) {
          B.scopes = this.scopes;
        } else if (B instanceof h31.BaseExternalAccountClient) {
          B.scopes = this.getAnyScopes();
        }
        return await Dx(this, Cx, "m", rt).call(this, B);
      }
      B = await this._tryGetApplicationCredentialsFromWellKnownFile(A);
      if (B) {
        if (B instanceof nt.JWT) {
          B.scopes = this.scopes;
        } else if (B instanceof h31.BaseExternalAccountClient) {
          B.scopes = this.getAnyScopes();
        }
        return await Dx(this, Cx, "m", rt).call(this, B);
      }
      if (await this._checkIsGCE()) {
        A.scopes = this.getAnyScopes();
        return await Dx(this, Cx, "m", rt).call(this, new fw6.Compute(A));
      }
      throw new Error(BX.GoogleAuthExceptionMessages.NO_ADC_FOUND);
    }
    async _checkIsGCE() {
      if (this.checkIsGCE === undefined) {
        this.checkIsGCE = f31.getGCPResidency() || (await f31.isAvailable());
      }
      return this.checkIsGCE;
    }
    async _tryGetApplicationCredentialsFromEnvironmentVariable(A) {
      let B = process.env.GOOGLE_APPLICATION_CREDENTIALS || process.env.google_application_credentials;
      if (!B || B.length === 0) {
        return null;
      }
      try {
        return this._getApplicationCredentialsFromFilePath(B, A);
      } catch (Q) {
        if (Q instanceof Error) {
          Q.message = `Unable to read the credential file specified by the GOOGLE_APPLICATION_CREDENTIALS environment variable: ${Q.message}`;
        }
        throw Q;
      }
    }
    async _tryGetApplicationCredentialsFromWellKnownFile(A) {
      let B = null;
      if (this._isWindows()) {
        B = process.env.APPDATA;
      } else {
        let Z = process.env.HOME;
        if (Z) {
          B = PK0.join(Z, ".config");
        }
      }
      if (B) {
        B = PK0.join(B, "gcloud", "application_default_credentials.json");
        if (!g31.existsSync(B)) {
          B = null;
        }
      }
      if (!B) {
        return null;
      }
      return await this._getApplicationCredentialsFromFilePath(B, A);
    }
    async _getApplicationCredentialsFromFilePath(A, B = {}) {
      if (!A || A.length === 0) {
        throw new Error("The file path is invalid.");
      }
      try {
        A = g31.realpathSync(A);
        if (!g31.lstatSync(A).isFile()) {
          throw new Error();
        }
      } catch (Z) {
        if (Z instanceof Error) {
          Z.message = `The file at ${A} does not exist, or it is not a file. ${Z.message}`;
        }
        throw Z;
      }
      let Q = g31.createReadStream(A);
      return this.fromStream(Q, B);
    }
    fromImpersonatedJSON(A) {
      if (!A) {
        throw new Error("Must pass in a JSON object containing an  impersonated refresh token");
      }
      if (A.type !== at.IMPERSONATED_ACCOUNT_TYPE) {
        throw new Error(`The incoming JSON object does not have the "${at.IMPERSONATED_ACCOUNT_TYPE}" type`);
      }
      if (!A.source_credentials) {
        throw new Error("The incoming JSON object does not contain a source_credentials field");
      }
      if (!A.service_account_impersonation_url) {
        throw new Error("The incoming JSON object does not contain a service_account_impersonation_url field");
      }
      let Y = this.fromJSON(A.source_credentials);
      if (A.service_account_impersonation_url?.length > 256) {
        throw new RangeError(`Target principal is too long: ${A.service_account_impersonation_url}`);
      }
      let I = /(?<target>[^/]+):(generateAccessToken|generateIdToken)$/.exec(A.service_account_impersonation_url)?.groups?.target;
      if (!I) {
        throw new RangeError(`Cannot extract target principal from ${A.service_account_impersonation_url}`);
      }
      let W = this.getAnyScopes() ?? [];
      return new at.Impersonated({
        ...A,
        sourceClient: Y,
        targetPrincipal: I,
        targetScopes: Array.isArray(W) ? W : [W]
      });
    }
    fromJSON(A, B = {}) {
      let Q;
      let Z = js2.originalOrCamelOptions(B).get("universe_domain");
      if (A.type === Ps2.USER_REFRESH_ACCOUNT_TYPE) {
        Q = new Ps2.UserRefreshClient(B);
        Q.fromJSON(A);
      } else if (A.type === at.IMPERSONATED_ACCOUNT_TYPE) {
        Q = this.fromImpersonatedJSON(A);
      } else if (A.type === h31.EXTERNAL_ACCOUNT_TYPE) {
        Q = uw6.ExternalAccountClient.fromJSON(A, B);
        Q.scopes = this.getAnyScopes();
      } else if (A.type === Ss2.EXTERNAL_ACCOUNT_AUTHORIZED_USER_TYPE) {
        Q = new Ss2.ExternalAccountAuthorizedUserClient(A, B);
      } else {
        B.scopes = this.scopes;
        Q = new nt.JWT(B);
        this.setGapicJWTValues(Q);
        Q.fromJSON(A);
      }
      if (Z) {
        Q.universeDomain = Z;
      }
      return Q;
    }
    _cacheClientFromJSON(A, B) {
      let Q = this.fromJSON(A, B);
      this.jsonContent = A;
      this.cachedCredential = Q;
      return Q;
    }
    fromStream(A, B = {}, Q) {
      let Z = {};
      if (typeof B === "function") {
        Q = B;
      } else {
        Z = B;
      }
      if (Q) {
        this.fromStreamAsync(A, Z).then(G => Q(null, G), Q);
      } else {
        return this.fromStreamAsync(A, Z);
      }
    }
    fromStreamAsync(A, B) {
      return new Promise((Q, Z) => {
        if (!A) {
          throw new Error("Must pass in a stream containing the Google auth settings.");
        }
        let G = [];
        A.setEncoding("utf8").on("error", Z).on("data", Y => G.push(Y)).on("end", () => {
          try {
            try {
              let Y = JSON.parse(G.join(""));
              let I = this._cacheClientFromJSON(Y, B);
              return Q(I);
            } catch (Y) {
              if (!this.keyFilename) {
                throw Y;
              }
              let I = new nt.JWT({
                ...this.clientOptions,
                keyFile: this.keyFilename
              });
              this.cachedCredential = I;
              this.setGapicJWTValues(I);
              return Q(I);
            }
          } catch (Y) {
            return Z(Y);
          }
        });
      });
    }
    fromAPIKey(A, B = {}) {
      return new nt.JWT({
        ...B,
        apiKey: A
      });
    }
    _isWindows() {
      let A = xw6.platform();
      if (A && A.length >= 3) {
        if (A.substring(0, 3).toLowerCase() === "win") {
          return true;
        }
      }
      return false;
    }
    async getDefaultServiceProjectId() {
      return new Promise(A => {
        _w6.exec("gcloud config config-helper --format json", (B, Q) => {
          if (!B && Q) {
            try {
              let Z = JSON.parse(Q).configuration.properties.core.project;
              A(Z);
              return;
            } catch (Z) {}
          }
          A(null);
        });
      });
    }
    getProductionProjectId() {
      return process.env.GCLOUD_PROJECT || process.env.GOOGLE_CLOUD_PROJECT || process.env.gcloud_project || process.env.google_cloud_project;
    }
    async getFileProjectId() {
      if (this.cachedCredential) {
        return this.cachedCredential.projectId;
      }
      if (this.keyFilename) {
        let B = await this.getClient();
        if (B && B.projectId) {
          return B.projectId;
        }
      }
      let A = await this._tryGetApplicationCredentialsFromEnvironmentVariable();
      if (A) {
        return A.projectId;
      } else {
        return null;
      }
    }
    async getExternalAccountClientProjectId() {
      if (!this.jsonContent || this.jsonContent.type !== h31.EXTERNAL_ACCOUNT_TYPE) {
        return null;
      }
      return await (await this.getClient()).getProjectId();
    }
    async getGCEProjectId() {
      try {
        return await f31.project("project-id");
      } catch (A) {
        return null;
      }
    }
    getCredentials(A) {
      if (A) {
        this.getCredentialsAsync().then(B => A(null, B), A);
      } else {
        return this.getCredentialsAsync();
      }
    }
    async getCredentialsAsync() {
      let A = await this.getClient();
      if (A instanceof at.Impersonated) {
        return {
          client_email: A.getTargetPrincipal()
        };
      }
      if (A instanceof h31.BaseExternalAccountClient) {
        let B = A.getServiceAccountEmail();
        if (B) {
          return {
            client_email: B,
            universe_domain: A.universeDomain
          };
        }
      }
      if (this.jsonContent) {
        return {
          client_email: this.jsonContent.client_email,
          private_key: this.jsonContent.private_key,
          universe_domain: this.jsonContent.universe_domain
        };
      }
      if (await this._checkIsGCE()) {
        let [B, Q] = await Promise.all([f31.instance("service-accounts/default/email"), this.getUniverseDomain()]);
        return {
          client_email: B,
          universe_domain: Q
        };
      }
      throw new Error(BX.GoogleAuthExceptionMessages.NO_CREDENTIALS_FOUND);
    }
    async getClient() {
      if (this.cachedCredential) {
        return this.cachedCredential;
      }
      Ts2(this, st, Dx(this, st, "f") || Dx(this, Cx, "m", ys2).call(this), "f");
      try {
        return await Dx(this, st, "f");
      } finally {
        Ts2(this, st, null, "f");
      }
    }
    async getIdTokenClient(A) {
      let B = await this.getClient();
      if (!("fetchIdToken" in B)) {
        throw new Error("Cannot fetch ID token in this environment, use GCE or set the GOOGLE_APPLICATION_CREDENTIALS environment variable to a service account credentials JSON file.");
      }
      return new hw6.IdTokenClient({
        targetAudience: A,
        idTokenProvider: B
      });
    }
    async getAccessToken() {
      return (await (await this.getClient()).getAccessToken()).token;
    }
    async getRequestHeaders(A) {
      return (await this.getClient()).getRequestHeaders(A);
    }
    async authorizeRequest(A) {
      A = A || {};
      let B = A.url || A.uri;
      let Z = await (await this.getClient()).getRequestHeaders(B);
      A.headers = Object.assign(A.headers || {}, Z);
      return A;
    }
    async request(A) {
      return (await this.getClient()).request(A);
    }
    getEnv() {
      return gw6.getEnv();
    }
    async sign(A, B) {
      let Q = await this.getClient();
      let Z = await this.getUniverseDomain();
      B = B || `https://iamcredentials.${Z}/v1/projects/-/serviceAccounts/`;
      if (Q instanceof at.Impersonated) {
        return (await Q.sign(A)).signedBlob;
      }
      let G = vw6.createCrypto();
      if (Q instanceof nt.JWT && Q.key) {
        return await G.sign(Q.key, A);
      }
      let Y = await this.getCredentials();
      if (!Y.client_email) {
        throw new Error("Cannot sign data without `client_email`.");
      }
      return this.signBlob(G, Y.client_email, A, B);
    }
    async signBlob(A, B, Q, Z) {
      let G = new URL(`${Z}${B}:signBlob`);
      return (await this.request({
        method: "POST",
        url: G.href,
        data: {
          payload: A.encodeBase64StringUtf8(Q)
        },
        retry: true,
        retryConfig: {
          httpMethodsToRetry: ["POST"]
        }
      })).data.signedBlob;
    }
  }
  BX.GoogleAuth = SK0;
  st = new WeakMap();
  Cx = new WeakSet();
  rt = async function A(B, Q = process.env.GOOGLE_CLOUD_QUOTA_PROJECT || null) {
    let Z = await this.getProjectIdOptional();
    if (Q) {
      B.quotaProjectId = Q;
    }
    this.cachedCredential = B;
    return {
      credential: B,
      projectId: Z
    };
  };
  ys2 = async function A() {
    if (this.jsonContent) {
      return this._cacheClientFromJSON(this.jsonContent, this.clientOptions);
    } else if (this.keyFilename) {
      let B = PK0.resolve(this.keyFilename);
      let Q = g31.createReadStream(B);
      return await this.fromStreamAsync(Q, this.clientOptions);
    } else if (this.apiKey) {
      let B = await this.fromAPIKey(this.apiKey, this.clientOptions);
      B.scopes = this.scopes;
      let {
        credential: Q
      } = await Dx(this, Cx, "m", rt).call(this, B);
      return Q;
    } else {
      let {
        credential: B
      } = await this.getApplicationDefaultAsync(this.clientOptions);
      return B;
    }
  };
  SK0.DefaultTransporter = bw6.DefaultTransporter;
}