Dq2 => {
  Object.defineProperty(Dq2, "__esModule", {
    value: true
  });
  Dq2.fromTokenFile = undefined;
  var Oi4 = FU();
  var Ri4 = nB();
  var Ti4 = X1("fs");
  var Pi4 = JY0();
  var zq2 = "AWS_WEB_IDENTITY_TOKEN_FILE";
  var Si4 = "AWS_ROLE_ARN";
  var ji4 = "AWS_ROLE_SESSION_NAME";
  var yi4 = (A = {}) => async () => {
    A.logger?.debug("@aws-sdk/credential-provider-web-identity - fromTokenFile");
    let B = A?.webIdentityTokenFile ?? process.env[zq2];
    let Q = A?.roleArn ?? process.env[Si4];
    let Z = A?.roleSessionName ?? process.env[ji4];
    if (!B || !Q) {
      throw new Ri4.CredentialsProviderError("Web identity configuration not specified", {
        logger: A.logger
      });
    }
    let G = await Pi4.fromWebToken({
      ...A,
      webIdentityToken: Ti4.readFileSync(B, {
        encoding: "ascii"
      }),
      roleArn: Q,
      roleSessionName: Z
    })();
    if (B === process.env[zq2]) {
      Oi4.setCredentialFeature(G, "CREDENTIALS_ENV_VARS_STS_WEB_ID_TOKEN", "h");
    }
    return G;
  };
  Dq2.fromTokenFile = yi4;
}