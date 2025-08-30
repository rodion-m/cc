vSA => {
  Object.defineProperty(vSA, "__esModule", {
    value: true
  });
  vSA.fromTokenFile = undefined;
  var Ox9 = k$();
  var Rx9 = nB();
  var Tx9 = X1("fs");
  var Px9 = T00();
  var xSA = "AWS_WEB_IDENTITY_TOKEN_FILE";
  var Sx9 = "AWS_ROLE_ARN";
  var jx9 = "AWS_ROLE_SESSION_NAME";
  var yx9 = (A = {}) => async () => {
    A.logger?.debug("@aws-sdk/credential-provider-web-identity - fromTokenFile");
    let B = A?.webIdentityTokenFile ?? process.env[xSA];
    let Q = A?.roleArn ?? process.env[Sx9];
    let Z = A?.roleSessionName ?? process.env[jx9];
    if (!B || !Q) {
      throw new Rx9.CredentialsProviderError("Web identity configuration not specified", {
        logger: A.logger
      });
    }
    let G = await Px9.fromWebToken({
      ...A,
      webIdentityToken: Tx9.readFileSync(B, {
        encoding: "ascii"
      }),
      roleArn: Q,
      roleSessionName: Z
    })();
    if (B === process.env[xSA]) {
      Ox9.setCredentialFeature(G, "CREDENTIALS_ENV_VARS_STS_WEB_ID_TOKEN", "h");
    }
    return G;
  };
  vSA.fromTokenFile = yx9;
}