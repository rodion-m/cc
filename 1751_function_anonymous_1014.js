WpA => {
  Object.defineProperty(WpA, "__esModule", {
    value: true
  });
  WpA.getRuntimeConfig = undefined;
  var SA4 = OW();
  var jA4 = zB();
  var yA4 = qG();
  var kA4 = wG();
  var YpA = XB0();
  var IpA = mB();
  var _A4 = wB0();
  var xA4 = GpA();
  var vA4 = A => {
    return {
      apiVersion: "2011-06-15",
      base64Decoder: A?.base64Decoder ?? YpA.fromBase64,
      base64Encoder: A?.base64Encoder ?? YpA.toBase64,
      disableHostPrefix: A?.disableHostPrefix ?? false,
      endpointProvider: A?.endpointProvider ?? xA4.defaultEndpointResolver,
      extensions: A?.extensions ?? [],
      httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? _A4.defaultSTSHttpAuthSchemeProvider,
      httpAuthSchemes: A?.httpAuthSchemes ?? [{
        schemeId: "aws.auth#sigv4",
        identityProvider: B => B.getIdentityProvider("aws.auth#sigv4"),
        signer: new SA4.AwsSdkSigV4Signer()
      }, {
        schemeId: "smithy.api#noAuth",
        identityProvider: B => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
        signer: new jA4.NoAuthSigner()
      }],
      logger: A?.logger ?? new yA4.NoOpLogger(),
      serviceId: A?.serviceId ?? "STS",
      urlParser: A?.urlParser ?? kA4.parseUrl,
      utf8Decoder: A?.utf8Decoder ?? IpA.fromUtf8,
      utf8Encoder: A?.utf8Encoder ?? IpA.toUtf8
    };
  };
  WpA.getRuntimeConfig = vA4;
}