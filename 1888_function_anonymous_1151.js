I92 => {
  Object.defineProperty(I92, "__esModule", {
    value: true
  });
  I92.fromHttp = undefined;
  var tH4 = Ng();
  var eH4 = pC();
  var Az4 = y7();
  var G92 = nB();
  var Bz4 = tH4.__importDefault(X1("fs/promises"));
  var Qz4 = tQ2();
  var Y92 = A92();
  var Zz4 = Z92();
  var Gz4 = "AWS_CONTAINER_CREDENTIALS_RELATIVE_URI";
  var Yz4 = "http://169.254.170.2";
  var Iz4 = "AWS_CONTAINER_CREDENTIALS_FULL_URI";
  var Wz4 = "AWS_CONTAINER_AUTHORIZATION_TOKEN_FILE";
  var Jz4 = "AWS_CONTAINER_AUTHORIZATION_TOKEN";
  var Xz4 = (A = {}) => {
    A.logger?.debug("@aws-sdk/credential-provider-http - fromHttp");
    let B;
    let Q = A.awsContainerCredentialsRelativeUri ?? process.env[Gz4];
    let Z = A.awsContainerCredentialsFullUri ?? process.env[Iz4];
    let G = A.awsContainerAuthorizationToken ?? process.env[Jz4];
    let Y = A.awsContainerAuthorizationTokenFile ?? process.env[Wz4];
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
      B = `${Yz4}${Q}`;
    } else {
      throw new G92.CredentialsProviderError(`No HTTP credential provider host provided.
Set AWS_CONTAINER_CREDENTIALS_FULL_URI or AWS_CONTAINER_CREDENTIALS_RELATIVE_URI.`, {
        logger: A.logger
      });
    }
    let W = new URL(B);
    Qz4.checkUrl(W, A.logger);
    let J = new Az4.NodeHttpHandler({
      requestTimeout: A.timeout ?? 1000,
      connectionTimeout: A.timeout ?? 1000
    });
    return Zz4.retryWrapper(async () => {
      let X = Y92.createGetRequest(W);
      if (G) {
        X.headers.Authorization = G;
      } else if (Y) {
        X.headers.Authorization = (await Bz4.default.readFile(Y)).toString();
      }
      try {
        let F = await J.handle(X);
        return Y92.getCredentials(F.response).then(V => eH4.setCredentialFeature(V, "CREDENTIALS_HTTP", "z"));
      } catch (F) {
        throw new G92.CredentialsProviderError(String(F), {
          logger: A.logger
        });
      }
    }, A.maxRetries ?? 3, A.timeout ?? 1000);
  };
  I92.fromHttp = Xz4;
}