MvA => {
  Object.defineProperty(MvA, "__esModule", {
    value: true
  });
  MvA.fromHttp = undefined;
  var ic9 = kxA();
  var nc9 = uN();
  var ac9 = y7();
  var NvA = nB();
  var sc9 = ic9.__importDefault(X1("fs/promises"));
  var rc9 = vxA();
  var LvA = EvA();
  var oc9 = qvA();
  var tc9 = "AWS_CONTAINER_CREDENTIALS_RELATIVE_URI";
  var ec9 = "http://169.254.170.2";
  var Al9 = "AWS_CONTAINER_CREDENTIALS_FULL_URI";
  var Bl9 = "AWS_CONTAINER_AUTHORIZATION_TOKEN_FILE";
  var Ql9 = "AWS_CONTAINER_AUTHORIZATION_TOKEN";
  var Zl9 = (A = {}) => {
    A.logger?.debug("@aws-sdk/credential-provider-http - fromHttp");
    let B;
    let Q = A.awsContainerCredentialsRelativeUri ?? process.env[tc9];
    let Z = A.awsContainerCredentialsFullUri ?? process.env[Al9];
    let G = A.awsContainerAuthorizationToken ?? process.env[Ql9];
    let Y = A.awsContainerAuthorizationTokenFile ?? process.env[Bl9];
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
      B = `${ec9}${Q}`;
    } else {
      throw new NvA.CredentialsProviderError(`No HTTP credential provider host provided.
Set AWS_CONTAINER_CREDENTIALS_FULL_URI or AWS_CONTAINER_CREDENTIALS_RELATIVE_URI.`, {
        logger: A.logger
      });
    }
    let W = new URL(B);
    rc9.checkUrl(W, A.logger);
    let J = new ac9.NodeHttpHandler({
      requestTimeout: A.timeout ?? 1000,
      connectionTimeout: A.timeout ?? 1000
    });
    return oc9.retryWrapper(async () => {
      let X = LvA.createGetRequest(W);
      if (G) {
        X.headers.Authorization = G;
      } else if (Y) {
        X.headers.Authorization = (await sc9.default.readFile(Y)).toString();
      }
      try {
        let F = await J.handle(X);
        return LvA.getCredentials(F.response).then(V => nc9.setCredentialFeature(V, "CREDENTIALS_HTTP", "z"));
      } catch (F) {
        throw new NvA.CredentialsProviderError(String(F), {
          logger: A.logger
        });
      }
    }, A.maxRetries ?? 3, A.timeout ?? 1000);
  };
  MvA.fromHttp = Zl9;
}