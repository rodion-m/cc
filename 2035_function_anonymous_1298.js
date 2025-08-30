MU2 => {
  Object.defineProperty(MU2, "__esModule", {
    value: true
  });
  MU2.getRuntimeConfig = undefined;
  var Rm4 = iK();
  var Tm4 = zB();
  var Pm4 = k5();
  var Sm4 = wG();
  var NU2 = pg();
  var LU2 = mB();
  var jm4 = ZG0();
  var ym4 = qU2();
  var km4 = A => {
    return {
      apiVersion: "2011-06-15",
      base64Decoder: A?.base64Decoder ?? NU2.fromBase64,
      base64Encoder: A?.base64Encoder ?? NU2.toBase64,
      disableHostPrefix: A?.disableHostPrefix ?? false,
      endpointProvider: A?.endpointProvider ?? ym4.defaultEndpointResolver,
      extensions: A?.extensions ?? [],
      httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? jm4.defaultSTSHttpAuthSchemeProvider,
      httpAuthSchemes: A?.httpAuthSchemes ?? [{
        schemeId: "aws.auth#sigv4",
        identityProvider: B => B.getIdentityProvider("aws.auth#sigv4"),
        signer: new Rm4.AwsSdkSigV4Signer()
      }, {
        schemeId: "smithy.api#noAuth",
        identityProvider: B => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
        signer: new Tm4.NoAuthSigner()
      }],
      logger: A?.logger ?? new Pm4.NoOpLogger(),
      serviceId: A?.serviceId ?? "STS",
      urlParser: A?.urlParser ?? Sm4.parseUrl,
      utf8Decoder: A?.utf8Decoder ?? LU2.fromUtf8,
      utf8Encoder: A?.utf8Encoder ?? LU2.toUtf8
    };
  };
  MU2.getRuntimeConfig = km4;
}