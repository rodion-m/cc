ziA => {
  Object.defineProperty(ziA, "__esModule", {
    value: true
  });
  ziA.fromTokenFile = undefined;
  var NB4 = uN();
  var LB4 = nB();
  var MB4 = X1("fs");
  var OB4 = WQ0();
  var HiA = "AWS_WEB_IDENTITY_TOKEN_FILE";
  var RB4 = "AWS_ROLE_ARN";
  var TB4 = "AWS_ROLE_SESSION_NAME";
  var PB4 = (A = {}) => async () => {
    A.logger?.debug("@aws-sdk/credential-provider-web-identity - fromTokenFile");
    let B = A?.webIdentityTokenFile ?? process.env[HiA];
    let Q = A?.roleArn ?? process.env[RB4];
    let Z = A?.roleSessionName ?? process.env[TB4];
    if (!B || !Q) {
      throw new LB4.CredentialsProviderError("Web identity configuration not specified", {
        logger: A.logger
      });
    }
    let G = await OB4.fromWebToken({
      ...A,
      webIdentityToken: MB4.readFileSync(B, {
        encoding: "ascii"
      }),
      roleArn: Q,
      roleSessionName: Z
    })();
    if (B === process.env[HiA]) {
      NB4.setCredentialFeature(G, "CREDENTIALS_ENV_VARS_STS_WEB_ID_TOKEN", "h");
    }
    return G;
  };
  ziA.fromTokenFile = PB4;
}