I$2 => {
  Object.defineProperty(I$2, "__esModule", {
    value: true
  });
  I$2.getRuntimeConfig = undefined;
  var gc4 = iK();
  var uc4 = zB();
  var mc4 = k5();
  var dc4 = wG();
  var G$2 = pg();
  var Y$2 = mB();
  var cc4 = iG0();
  var lc4 = Z$2();
  var pc4 = A => {
    return {
      apiVersion: "2019-06-10",
      base64Decoder: A?.base64Decoder ?? G$2.fromBase64,
      base64Encoder: A?.base64Encoder ?? G$2.toBase64,
      disableHostPrefix: A?.disableHostPrefix ?? false,
      endpointProvider: A?.endpointProvider ?? lc4.defaultEndpointResolver,
      extensions: A?.extensions ?? [],
      httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? cc4.defaultSSOHttpAuthSchemeProvider,
      httpAuthSchemes: A?.httpAuthSchemes ?? [{
        schemeId: "aws.auth#sigv4",
        identityProvider: B => B.getIdentityProvider("aws.auth#sigv4"),
        signer: new gc4.AwsSdkSigV4Signer()
      }, {
        schemeId: "smithy.api#noAuth",
        identityProvider: B => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
        signer: new uc4.NoAuthSigner()
      }],
      logger: A?.logger ?? new mc4.NoOpLogger(),
      serviceId: A?.serviceId ?? "SSO",
      urlParser: A?.urlParser ?? dc4.parseUrl,
      utf8Decoder: A?.utf8Decoder ?? Y$2.fromUtf8,
      utf8Encoder: A?.utf8Encoder ?? Y$2.toUtf8
    };
  };
  I$2.getRuntimeConfig = pc4;
}