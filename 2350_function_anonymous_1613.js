hs2 => {
  Object.defineProperty(hs2, "__esModule", {
    value: true
  });
  hs2.DownscopedClient = hs2.EXPIRATION_TIME_OFFSET = hs2.MAX_ACCESS_BOUNDARY_RULES_COUNT = undefined;
  var mw6 = X1("stream");
  var dw6 = IM();
  var cw6 = tV0();
  var lw6 = "urn:ietf:params:oauth:grant-type:token-exchange";
  var pw6 = "urn:ietf:params:oauth:token-type:access_token";
  var iw6 = "urn:ietf:params:oauth:token-type:access_token";
  hs2.MAX_ACCESS_BOUNDARY_RULES_COUNT = 10;
  hs2.EXPIRATION_TIME_OFFSET = 300000;
  class fs2 extends dw6.AuthClient {
    constructor(A, B, Q, Z) {
      super({
        ...Q,
        quotaProjectId: Z
      });
      this.authClient = A;
      this.credentialAccessBoundary = B;
      if (B.accessBoundary.accessBoundaryRules.length === 0) {
        throw new Error("At least one access boundary rule needs to be defined.");
      } else if (B.accessBoundary.accessBoundaryRules.length > hs2.MAX_ACCESS_BOUNDARY_RULES_COUNT) {
        throw new Error(`The provided access boundary has more than ${hs2.MAX_ACCESS_BOUNDARY_RULES_COUNT} access boundary rules.`);
      }
      for (let G of B.accessBoundary.accessBoundaryRules) {
        if (G.availablePermissions.length === 0) {
          throw new Error("At least one permission should be defined in access boundary rules.");
        }
      }
      this.stsCredential = new cw6.StsCredentials(`https://sts.${this.universeDomain}/v1/token`);
      this.cachedDownscopedAccessToken = null;
    }
    setCredentials(A) {
      if (!A.expiry_date) {
        throw new Error("The access token expiry_date field is missing in the provided credentials.");
      }
      super.setCredentials(A);
      this.cachedDownscopedAccessToken = A;
    }
    async getAccessToken() {
      if (!this.cachedDownscopedAccessToken || this.isExpired(this.cachedDownscopedAccessToken)) {
        await this.refreshAccessTokenAsync();
      }
      return {
        token: this.cachedDownscopedAccessToken.access_token,
        expirationTime: this.cachedDownscopedAccessToken.expiry_date,
        res: this.cachedDownscopedAccessToken.res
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
          let I = G.config.data instanceof mw6.Readable;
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
      let B = (await this.authClient.getAccessToken()).token;
      let Q = {
        grantType: lw6,
        requestedTokenType: pw6,
        subjectToken: B,
        subjectTokenType: iw6
      };
      let Z = await this.stsCredential.exchangeToken(Q, undefined, this.credentialAccessBoundary);
      let G = this.authClient.credentials?.expiry_date || null;
      let Y = Z.expires_in ? new Date().getTime() + Z.expires_in * 1000 : G;
      this.cachedDownscopedAccessToken = {
        access_token: Z.access_token,
        expiry_date: Y,
        res: Z.res
      };
      this.credentials = {};
      Object.assign(this.credentials, this.cachedDownscopedAccessToken);
      delete this.credentials.res;
      this.emit("tokens", {
        refresh_token: null,
        expiry_date: this.cachedDownscopedAccessToken.expiry_date,
        access_token: this.cachedDownscopedAccessToken.access_token,
        token_type: "Bearer",
        id_token: null
      });
      return this.cachedDownscopedAccessToken;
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
  hs2.DownscopedClient = fs2;
}