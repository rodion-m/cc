dMA => {
  Object.defineProperty(dMA, "__esModule", {
    value: true
  });
  dMA.fromHttp = undefined;
  var AP9 = Th();
  var BP9 = k$();
  var QP9 = y7();
  var uMA = nB();
  var ZP9 = AP9.__importDefault(X1("fs/promises"));
  var GP9 = xMA();
  var mMA = bMA();
  var YP9 = gMA();
  var IP9 = "AWS_CONTAINER_CREDENTIALS_RELATIVE_URI";
  var WP9 = "http://169.254.170.2";
  var JP9 = "AWS_CONTAINER_CREDENTIALS_FULL_URI";
  var XP9 = "AWS_CONTAINER_AUTHORIZATION_TOKEN_FILE";
  var FP9 = "AWS_CONTAINER_AUTHORIZATION_TOKEN";
  var VP9 = (A = {}) => {
    A.logger?.debug("@aws-sdk/credential-provider-http - fromHttp");
    let B;
    let Q = A.awsContainerCredentialsRelativeUri ?? process.env[IP9];
    let Z = A.awsContainerCredentialsFullUri ?? process.env[JP9];
    let G = A.awsContainerAuthorizationToken ?? process.env[FP9];
    let Y = A.awsContainerAuthorizationTokenFile ?? process.env[XP9];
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
      B = `${WP9}${Q}`;
    } else {
      throw new uMA.CredentialsProviderError(`No HTTP credential provider host provided.
Set AWS_CONTAINER_CREDENTIALS_FULL_URI or AWS_CONTAINER_CREDENTIALS_RELATIVE_URI.`, {
        logger: A.logger
      });
    }
    let W = new URL(B);
    GP9.checkUrl(W, A.logger);
    let J = new QP9.NodeHttpHandler({
      requestTimeout: A.timeout ?? 1000,
      connectionTimeout: A.timeout ?? 1000
    });
    return YP9.retryWrapper(async () => {
      let X = mMA.createGetRequest(W);
      if (G) {
        X.headers.Authorization = G;
      } else if (Y) {
        X.headers.Authorization = (await ZP9.default.readFile(Y)).toString();
      }
      try {
        let F = await J.handle(X);
        return mMA.getCredentials(F.response).then(V => BP9.setCredentialFeature(V, "CREDENTIALS_HTTP", "z"));
      } catch (F) {
        throw new uMA.CredentialsProviderError(String(F), {
          logger: A.logger
        });
      }
    }, A.maxRetries ?? 3, A.timeout ?? 1000);
  };
  dMA.fromHttp = VP9;
}