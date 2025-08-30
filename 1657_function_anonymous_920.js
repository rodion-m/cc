rRA => {
  Object.defineProperty(rRA, "__esModule", {
    value: true
  });
  rRA.getRuntimeConfig = undefined;
  var dj9 = MW();
  var cj9 = zB();
  var lj9 = V6();
  var pj9 = wG();
  var aRA = ny();
  var sRA = mB();
  var ij9 = R10();
  var nj9 = nRA();
  var aj9 = A => {
    return {
      apiVersion: "2019-06-10",
      base64Decoder: A?.base64Decoder ?? aRA.fromBase64,
      base64Encoder: A?.base64Encoder ?? aRA.toBase64,
      disableHostPrefix: A?.disableHostPrefix ?? false,
      endpointProvider: A?.endpointProvider ?? nj9.defaultEndpointResolver,
      extensions: A?.extensions ?? [],
      httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? ij9.defaultSSOOIDCHttpAuthSchemeProvider,
      httpAuthSchemes: A?.httpAuthSchemes ?? [{
        schemeId: "aws.auth#sigv4",
        identityProvider: B => B.getIdentityProvider("aws.auth#sigv4"),
        signer: new dj9.AwsSdkSigV4Signer()
      }, {
        schemeId: "smithy.api#noAuth",
        identityProvider: B => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
        signer: new cj9.NoAuthSigner()
      }],
      logger: A?.logger ?? new lj9.NoOpLogger(),
      serviceId: A?.serviceId ?? "SSO OIDC",
      urlParser: A?.urlParser ?? pj9.parseUrl,
      utf8Decoder: A?.utf8Decoder ?? sRA.fromUtf8,
      utf8Encoder: A?.utf8Encoder ?? sRA.toUtf8
    };
  };
  rRA.getRuntimeConfig = aj9;
}