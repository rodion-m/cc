Mz2 => {
  Object.defineProperty(Mz2, "__esModule", {
    value: true
  });
  Mz2.fromHttp = undefined;
  var yf4 = _g();
  var kf4 = FU();
  var _f4 = y7();
  var Nz2 = nB();
  var xf4 = yf4.__importDefault(X1("fs/promises"));
  var vf4 = aH2();
  var Lz2 = Ez2();
  var bf4 = qz2();
  var ff4 = "AWS_CONTAINER_CREDENTIALS_RELATIVE_URI";
  var hf4 = "http://169.254.170.2";
  var gf4 = "AWS_CONTAINER_CREDENTIALS_FULL_URI";
  var uf4 = "AWS_CONTAINER_AUTHORIZATION_TOKEN_FILE";
  var mf4 = "AWS_CONTAINER_AUTHORIZATION_TOKEN";
  var df4 = (A = {}) => {
    A.logger?.debug("@aws-sdk/credential-provider-http - fromHttp");
    let B;
    let Q = A.awsContainerCredentialsRelativeUri ?? process.env[ff4];
    let Z = A.awsContainerCredentialsFullUri ?? process.env[gf4];
    let G = A.awsContainerAuthorizationToken ?? process.env[mf4];
    let Y = A.awsContainerAuthorizationTokenFile ?? process.env[uf4];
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
      B = `${hf4}${Q}`;
    } else {
      throw new Nz2.CredentialsProviderError(`No HTTP credential provider host provided.
Set AWS_CONTAINER_CREDENTIALS_FULL_URI or AWS_CONTAINER_CREDENTIALS_RELATIVE_URI.`, {
        logger: A.logger
      });
    }
    let W = new URL(B);
    vf4.checkUrl(W, A.logger);
    let J = new _f4.NodeHttpHandler({
      requestTimeout: A.timeout ?? 1000,
      connectionTimeout: A.timeout ?? 1000
    });
    return bf4.retryWrapper(async () => {
      let X = Lz2.createGetRequest(W);
      if (G) {
        X.headers.Authorization = G;
      } else if (Y) {
        X.headers.Authorization = (await xf4.default.readFile(Y)).toString();
      }
      try {
        let F = await J.handle(X);
        return Lz2.getCredentials(F.response).then(V => kf4.setCredentialFeature(V, "CREDENTIALS_HTTP", "z"));
      } catch (F) {
        throw new Nz2.CredentialsProviderError(String(F), {
          logger: A.logger
        });
      }
    }, A.maxRetries ?? 3, A.timeout ?? 1000);
  };
  Mz2.fromHttp = df4;
}