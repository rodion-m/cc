MV2 => {
  Object.defineProperty(MV2, "__esModule", {
    value: true
  });
  MV2.fromTokenFile = undefined;
  var H_4 = Aw();
  var z_4 = nB();
  var D_4 = X1("fs");
  var C_4 = o30();
  var LV2 = "AWS_WEB_IDENTITY_TOKEN_FILE";
  var U_4 = "AWS_ROLE_ARN";
  var E_4 = "AWS_ROLE_SESSION_NAME";
  var $_4 = (A = {}) => async () => {
    A.logger?.debug("@aws-sdk/credential-provider-web-identity - fromTokenFile");
    let B = A?.webIdentityTokenFile ?? process.env[LV2];
    let Q = A?.roleArn ?? process.env[U_4];
    let Z = A?.roleSessionName ?? process.env[E_4];
    if (!B || !Q) {
      throw new z_4.CredentialsProviderError("Web identity configuration not specified", {
        logger: A.logger
      });
    }
    let G = await C_4.fromWebToken({
      ...A,
      webIdentityToken: D_4.readFileSync(B, {
        encoding: "ascii"
      }),
      roleArn: Q,
      roleSessionName: Z
    })();
    if (B === process.env[LV2]) {
      H_4.setCredentialFeature(G, "CREDENTIALS_ENV_VARS_STS_WEB_ID_TOKEN", "h");
    }
    return G;
  };
  MV2.fromTokenFile = $_4;
}