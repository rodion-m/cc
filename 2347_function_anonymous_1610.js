Ms2 => {
  Object.defineProperty(Ms2, "__esModule", {
    value: true
  });
  Ms2.ExternalAccountAuthorizedUserClient = Ms2.EXTERNAL_ACCOUNT_AUTHORIZED_USER_TYPE = undefined;
  var Tw6 = IM();
  var Ns2 = rV0();
  var Pw6 = zw();
  var Sw6 = X1("stream");
  var jw6 = zx();
  Ms2.EXTERNAL_ACCOUNT_AUTHORIZED_USER_TYPE = "external_account_authorized_user";
  var yw6 = "https://sts.{universeDomain}/v1/oauthtoken";
  class RK0 extends Ns2.OAuthClientAuthHandler {
    constructor(A, B, Q) {
      super(Q);
      this.url = A;
      this.transporter = B;
    }
    async refreshToken(A, B) {
      let Q = new URLSearchParams({
        grant_type: "refresh_token",
        refresh_token: A
      });
      let Z = {
        "Content-Type": "application/x-www-form-urlencoded",
        ...B
      };
      let G = {
        ...RK0.RETRY_CONFIG,
        url: this.url,
        method: "POST",
        headers: Z,
        data: Q.toString(),
        responseType: "json"
      };
      this.applyClientAuthenticationOptions(G);
      try {
        let Y = await this.transporter.request(G);
        let I = Y.data;
        I.res = Y;
        return I;
      } catch (Y) {
        if (Y instanceof Pw6.GaxiosError && Y.response) {
          throw Ns2.getErrorFromOAuthErrorResponse(Y.response.data, Y);
        }
        throw Y;
      }
    }
  }
  class Ls2 extends Tw6.AuthClient {
    constructor(A, B) {
      super({
        ...A,
        ...B
      });
      if (A.universe_domain) {
        this.universeDomain = A.universe_domain;
      }
      this.refreshToken = A.refresh_token;
      let Z = {
        confidentialClientType: "basic",
        clientId: A.client_id,
        clientSecret: A.client_secret
      };
      this.externalAccountAuthorizedUserHandler = new RK0(A.token_url ?? yw6.replace("{universeDomain}", this.universeDomain), this.transporter, Z);
      this.cachedAccessToken = null;
      this.quotaProjectId = A.quota_project_id;
      if (typeof B?.eagerRefreshThresholdMillis !== "number") {
        this.eagerRefreshThresholdMillis = jw6.EXPIRATION_TIME_OFFSET;
      } else {
        this.eagerRefreshThresholdMillis = B.eagerRefreshThresholdMillis;
      }
      this.forceRefreshOnFailure = !!B?.forceRefreshOnFailure;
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
          let I = G.config.data instanceof Sw6.Readable;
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
      let A = await this.externalAccountAuthorizedUserHandler.refreshToken(this.refreshToken);
      this.cachedAccessToken = {
        access_token: A.access_token,
        expiry_date: new Date().getTime() + A.expires_in * 1000,
        res: A.res
      };
      if (A.refresh_token !== undefined) {
        this.refreshToken = A.refresh_token;
      }
      return this.cachedAccessToken;
    }
    isExpired(A) {
      let B = new Date().getTime();
      if (A.expiry_date) {
        return B >= A.expiry_date - this.eagerRefreshThresholdMillis;
      } else {
        return false;
      }
    }
  }
  Ms2.ExternalAccountAuthorizedUserClient = Ls2;
}