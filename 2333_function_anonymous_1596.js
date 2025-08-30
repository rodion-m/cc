Ta2 => {
  Object.defineProperty(Ta2, "__esModule", {
    value: true
  });
  Ta2.Impersonated = Ta2.IMPERSONATED_ACCOUNT_TYPE = undefined;
  var Ra2 = uu();
  var P$6 = zw();
  var S$6 = Kx();
  Ta2.IMPERSONATED_ACCOUNT_TYPE = "impersonated_service_account";
  class x31 extends Ra2.OAuth2Client {
    constructor(A = {}) {
      super(A);
      this.credentials = {
        expiry_date: 1,
        refresh_token: "impersonated-placeholder"
      };
      this.sourceClient = A.sourceClient ?? new Ra2.OAuth2Client();
      this.targetPrincipal = A.targetPrincipal ?? "";
      this.delegates = A.delegates ?? [];
      this.targetScopes = A.targetScopes ?? [];
      this.lifetime = A.lifetime ?? 3600;
      if (!S$6.originalOrCamelOptions(A).get("universe_domain")) {
        this.universeDomain = this.sourceClient.universeDomain;
      } else if (this.sourceClient.universeDomain !== this.universeDomain) {
        throw new RangeError(`Universe domain ${this.sourceClient.universeDomain} in source credentials does not match ${this.universeDomain} universe domain set for impersonated credentials.`);
      }
      this.endpoint = A.endpoint ?? `https://iamcredentials.${this.universeDomain}`;
    }
    async sign(A) {
      await this.sourceClient.getAccessToken();
      let B = `projects/-/serviceAccounts/${this.targetPrincipal}`;
      let Q = `${this.endpoint}/v1/${B}:signBlob`;
      let Z = {
        delegates: this.delegates,
        payload: Buffer.from(A).toString("base64")
      };
      return (await this.sourceClient.request({
        ...x31.RETRY_CONFIG,
        url: Q,
        data: Z,
        method: "POST"
      })).data;
    }
    getTargetPrincipal() {
      return this.targetPrincipal;
    }
    async refreshToken() {
      try {
        await this.sourceClient.getAccessToken();
        let I = "projects/-/serviceAccounts/" + this.targetPrincipal;
        let W = `${this.endpoint}/v1/${I}:generateAccessToken`;
        let J = {
          delegates: this.delegates,
          scope: this.targetScopes,
          lifetime: this.lifetime + "s"
        };
        let X = await this.sourceClient.request({
          ...x31.RETRY_CONFIG,
          url: W,
          data: J,
          method: "POST"
        });
        let F = X.data;
        this.credentials.access_token = F.accessToken;
        this.credentials.expiry_date = Date.parse(F.expireTime);
        return {
          tokens: this.credentials,
          res: X
        };
      } catch (I) {
        if (!(I instanceof Error)) {
          throw I;
        }
        let W = 0;
        let J = "";
        if (I instanceof P$6.GaxiosError) {
          W = I?.response?.data?.error?.status;
          J = I?.response?.data?.error?.message;
        }
        if (W && J) {
          I.message = `${W}: unable to impersonate: ${J}`;
          throw I;
        } else {
          I.message = `unable to impersonate: ${I}`;
          throw I;
        }
      }
    }
    async fetchIdToken(A, B) {
      await this.sourceClient.getAccessToken();
      let G = `projects/-/serviceAccounts/${this.targetPrincipal}`;
      let Y = `${this.endpoint}/v1/${G}:generateIdToken`;
      let I = {
        delegates: this.delegates,
        audience: A,
        includeEmail: B?.includeEmail ?? true,
        useEmailAzp: B?.includeEmail ?? true
      };
      return (await this.sourceClient.request({
        ...x31.RETRY_CONFIG,
        url: Y,
        data: I,
        method: "POST"
      })).data.token;
    }
  }
  Ta2.Impersonated = x31;
}