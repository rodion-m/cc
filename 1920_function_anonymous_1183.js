m82 => {
  Object.defineProperty(m82, "__esModule", {
    value: true
  });
  m82.fromTokenFile = undefined;
  var u$4 = pC();
  var m$4 = nB();
  var d$4 = X1("fs");
  var c$4 = t50();
  var u82 = "AWS_WEB_IDENTITY_TOKEN_FILE";
  var l$4 = "AWS_ROLE_ARN";
  var p$4 = "AWS_ROLE_SESSION_NAME";
  var i$4 = (A = {}) => async () => {
    A.logger?.debug("@aws-sdk/credential-provider-web-identity - fromTokenFile");
    let B = A?.webIdentityTokenFile ?? process.env[u82];
    let Q = A?.roleArn ?? process.env[l$4];
    let Z = A?.roleSessionName ?? process.env[p$4];
    if (!B || !Q) {
      throw new m$4.CredentialsProviderError("Web identity configuration not specified", {
        logger: A.logger
      });
    }
    let G = await c$4.fromWebToken({
      ...A,
      webIdentityToken: d$4.readFileSync(B, {
        encoding: "ascii"
      }),
      roleArn: Q,
      roleSessionName: Z
    })();
    if (B === process.env[u82]) {
      u$4.setCredentialFeature(G, "CREDENTIALS_ENV_VARS_STS_WEB_ID_TOKEN", "h");
    }
    return G;
  };
  m82.fromTokenFile = i$4;
}