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