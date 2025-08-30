zw2 => {
  Object.defineProperty(zw2, "__esModule", {
    value: true
  });
  zw2.getRuntimeConfig = undefined;
  var al4 = iK();
  var sl4 = zB();
  var rl4 = k5();
  var ol4 = wG();
  var Kw2 = pg();
  var Hw2 = mB();
  var tl4 = eG0();
  var el4 = Vw2();
  var Ap4 = A => {
    return {
      apiVersion: "2019-06-10",
      base64Decoder: A?.base64Decoder ?? Kw2.fromBase64,
      base64Encoder: A?.base64Encoder ?? Kw2.toBase64,
      disableHostPrefix: A?.disableHostPrefix ?? false,
      endpointProvider: A?.endpointProvider ?? el4.defaultEndpointResolver,
      extensions: A?.extensions ?? [],
      httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? tl4.defaultSSOOIDCHttpAuthSchemeProvider,
      httpAuthSchemes: A?.httpAuthSchemes ?? [{
        schemeId: "aws.auth#sigv4",
        identityProvider: B => B.getIdentityProvider("aws.auth#sigv4"),
        signer: new al4.AwsSdkSigV4Signer()
      }, {
        schemeId: "smithy.api#noAuth",
        identityProvider: B => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
        signer: new sl4.NoAuthSigner()
      }],
      logger: A?.logger ?? new rl4.NoOpLogger(),
      serviceId: A?.serviceId ?? "SSO OIDC",
      urlParser: A?.urlParser ?? ol4.parseUrl,
      utf8Decoder: A?.utf8Decoder ?? Hw2.fromUtf8,
      utf8Encoder: A?.utf8Encoder ?? Hw2.toUtf8
    };
  };
  zw2.getRuntimeConfig = Ap4;
}