xa2 => {
  Object.defineProperty(xa2, "__esModule", {
    value: true
  });
  xa2.StsCredentials = undefined;
  var v$6 = zw();
  var b$6 = X1("querystring");
  var f$6 = P31();
  var _a2 = rV0();
  class oV0 extends _a2.OAuthClientAuthHandler {
    constructor(A, B) {
      super(B);
      this.tokenExchangeEndpoint = A;
      this.transporter = new f$6.DefaultTransporter();
    }
    async exchangeToken(A, B, Q) {
      var Z;
      let I = {
        grant_type: A.grantType,
        resource: A.resource,
        audience: A.audience,
        scope: (Z = A.scope) === null || Z === undefined ? undefined : Z.join(" "),
        requested_token_type: A.requestedTokenType,
        subject_token: A.subjectToken,
        subject_token_type: A.subjectTokenType,
        actor_token: A.actingParty?.actorToken,
        actor_token_type: A.actingParty?.actorTokenType,
        options: Q && JSON.stringify(Q)
      };
      Object.keys(I).forEach(X => {
        if (typeof I[X] === "undefined") {
          delete I[X];
        }
      });
      let W = {
        "Content-Type": "application/x-www-form-urlencoded"
      };
      Object.assign(W, B || {});
      let J = {
        ...oV0.RETRY_CONFIG,
        url: this.tokenExchangeEndpoint.toString(),
        method: "POST",
        headers: W,
        data: b$6.stringify(I),
        responseType: "json"
      };
      this.applyClientAuthenticationOptions(J);
      try {
        let X = await this.transporter.request(J);
        let F = X.data;
        F.res = X;
        return F;
      } catch (X) {
        if (X instanceof v$6.GaxiosError && X.response) {
          throw _a2.getErrorFromOAuthErrorResponse(X.response.data, X);
        }
        throw X;
      }
    }
  }
  xa2.StsCredentials = oV0;
}