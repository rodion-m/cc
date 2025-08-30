Ma2 => {
  Object.defineProperty(Ma2, "__esModule", {
    value: true
  });
  Ma2.UserRefreshClient = Ma2.USER_REFRESH_ACCOUNT_TYPE = undefined;
  var O$6 = uu();
  var R$6 = X1("querystring");
  Ma2.USER_REFRESH_ACCOUNT_TYPE = "authorized_user";
  class $j1 extends O$6.OAuth2Client {
    constructor(A, B, Q, Z, G) {
      let Y = A && typeof A === "object" ? A : {
        clientId: A,
        clientSecret: B,
        refreshToken: Q,
        eagerRefreshThresholdMillis: Z,
        forceRefreshOnFailure: G
      };
      super(Y);
      this._refreshToken = Y.refreshToken;
      this.credentials.refresh_token = Y.refreshToken;
    }
    async refreshTokenNoCache(A) {
      return super.refreshTokenNoCache(this._refreshToken);
    }
    async fetchIdToken(A) {
      return (await this.transporter.request({
        ...$j1.RETRY_CONFIG,
        url: this.endpoints.oauth2TokenUrl,
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        method: "POST",
        data: R$6.stringify({
          client_id: this._clientId,
          client_secret: this._clientSecret,
          grant_type: "refresh_token",
          refresh_token: this._refreshToken,
          target_audience: A
        })
      })).data.id_token;
    }
    fromJSON(A) {
      if (!A) {
        throw new Error("Must pass in a JSON object containing the user refresh token");
      }
      if (A.type !== "authorized_user") {
        throw new Error("The incoming JSON object does not have the \"authorized_user\" type");
      }
      if (!A.client_id) {
        throw new Error("The incoming JSON object does not contain a client_id field");
      }
      if (!A.client_secret) {
        throw new Error("The incoming JSON object does not contain a client_secret field");
      }
      if (!A.refresh_token) {
        throw new Error("The incoming JSON object does not contain a refresh_token field");
      }
      this._clientId = A.client_id;
      this._clientSecret = A.client_secret;
      this._refreshToken = A.refresh_token;
      this.credentials.refresh_token = A.refresh_token;
      this.quotaProjectId = A.quota_project_id;
      this.universeDomain = A.universe_domain || this.universeDomain;
    }
    fromStream(A, B) {
      if (B) {
        this.fromStreamAsync(A).then(() => B(), B);
      } else {
        return this.fromStreamAsync(A);
      }
    }
    async fromStreamAsync(A) {
      return new Promise((B, Q) => {
        if (!A) {
          return Q(new Error("Must pass in a stream containing the user refresh token."));
        }
        let Z = "";
        A.setEncoding("utf8").on("error", Q).on("data", G => Z += G).on("end", () => {
          try {
            let G = JSON.parse(Z);
            this.fromJSON(G);
            return B();
          } catch (G) {
            return Q(G);
          }
        });
      });
    }
    static fromJSON(A) {
      let B = new $j1();
      B.fromJSON(A);
      return B;
    }
  }
  Ma2.UserRefreshClient = $j1;
}