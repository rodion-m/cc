cI2 => {
  Object.defineProperty(cI2, "__esModule", {
    value: true
  });
  cI2.fromHttp = undefined;
  var OT4 = xg();
  var RT4 = Aw();
  var TT4 = y7();
  var mI2 = nB();
  var PT4 = OT4.__importDefault(X1("fs/promises"));
  var ST4 = vI2();
  var dI2 = fI2();
  var jT4 = uI2();
  var yT4 = "AWS_CONTAINER_CREDENTIALS_RELATIVE_URI";
  var kT4 = "http://169.254.170.2";
  var _T4 = "AWS_CONTAINER_CREDENTIALS_FULL_URI";
  var xT4 = "AWS_CONTAINER_AUTHORIZATION_TOKEN_FILE";
  var vT4 = "AWS_CONTAINER_AUTHORIZATION_TOKEN";
  var bT4 = (A = {}) => {
    A.logger?.debug("@aws-sdk/credential-provider-http - fromHttp");
    let B;
    let Q = A.awsContainerCredentialsRelativeUri ?? process.env[yT4];
    let Z = A.awsContainerCredentialsFullUri ?? process.env[_T4];
    let G = A.awsContainerAuthorizationToken ?? process.env[vT4];
    let Y = A.awsContainerAuthorizationTokenFile ?? process.env[xT4];
    let I = A.logger?.constructor?.name === "NoOpLogger" || !A.logger ? console.warn : A.logger.warn;
    if (Q && Z) {
      I("@aws-sdk/credential-provider-http: you have set both awsContainerCredentialsRelativeUri and awsContainerCredentialsFullUri.");
      I("awsContainerCredentialsFullUri will take precedence.");
    }
    if (G && Y) {
      I("@aws-sdk/credential-provider-http: you have set both awsContainerAuthorizationToken and awsContainerAuthorizationTokenFile.");
      I("awsContainerAuthorizationToken will take precedence.");
    }
    if (Z) {
      B = Z;
    } else if (Q) {
      B = `${kT4}${Q}`;
    } else {
      throw new mI2.CredentialsProviderError(`No HTTP credential provider host provided.
Set AWS_CONTAINER_CREDENTIALS_FULL_URI or AWS_CONTAINER_CREDENTIALS_RELATIVE_URI.`, {
        logger: A.logger
      });
    }
    let W = new URL(B);
    ST4.checkUrl(W, A.logger);
    let J = new TT4.NodeHttpHandler({
      requestTimeout: A.timeout ?? 1000,
      connectionTimeout: A.timeout ?? 1000
    });
    return jT4.retryWrapper(async () => {
      let X = dI2.createGetRequest(W);
      if (G) {
        X.headers.Authorization = G;
      } else if (Y) {
        X.headers.Authorization = (await PT4.default.readFile(Y)).toString();
      }
      try {
        let F = await J.handle(X);
        return dI2.getCredentials(F.response).then(V => RT4.setCredentialFeature(V, "CREDENTIALS_HTTP", "z"));
      } catch (F) {
        throw new mI2.CredentialsProviderError(String(F), {
          logger: A.logger
        });
      }
    }, A.maxRetries ?? 3, A.timeout ?? 1000);
  };
  cI2.fromHttp = bT4;
}