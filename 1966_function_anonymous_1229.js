MW2 => {
  Object.defineProperty(MW2, "__esModule", {
    value: true
  });
  MW2.getRuntimeConfig = undefined;
  var XP4 = kW();
  var FP4 = zB();
  var VP4 = K6();
  var KP4 = wG();
  var NW2 = A_();
  var LW2 = mB();
  var HP4 = c70();
  var zP4 = qW2();
  var DP4 = A => {
    return {
      apiVersion: "2019-06-10",
      base64Decoder: A?.base64Decoder ?? NW2.fromBase64,
      base64Encoder: A?.base64Encoder ?? NW2.toBase64,
      disableHostPrefix: A?.disableHostPrefix ?? false,
      endpointProvider: A?.endpointProvider ?? zP4.defaultEndpointResolver,
      extensions: A?.extensions ?? [],
      httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? HP4.defaultSSOHttpAuthSchemeProvider,
      httpAuthSchemes: A?.httpAuthSchemes ?? [{
        schemeId: "aws.auth#sigv4",
        identityProvider: B => B.getIdentityProvider("aws.auth#sigv4"),
        signer: new XP4.AwsSdkSigV4Signer()
      }, {
        schemeId: "smithy.api#noAuth",
        identityProvider: B => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
        signer: new FP4.NoAuthSigner()
      }],
      logger: A?.logger ?? new VP4.NoOpLogger(),
      serviceId: A?.serviceId ?? "SSO",
      urlParser: A?.urlParser ?? KP4.parseUrl,
      utf8Decoder: A?.utf8Decoder ?? LW2.fromUtf8,
      utf8Encoder: A?.utf8Encoder ?? LW2.toUtf8
    };
  };
  MW2.getRuntimeConfig = DP4;
}