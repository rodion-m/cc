EF2 => {
  Object.defineProperty(EF2, "__esModule", {
    value: true
  });
  EF2.getRuntimeConfig = undefined;
  var wy4 = kW();
  var qy4 = zB();
  var Ny4 = K6();
  var Ly4 = wG();
  var CF2 = A_();
  var UF2 = mB();
  var My4 = X30();
  var Oy4 = DF2();
  var Ry4 = A => {
    return {
      apiVersion: "2011-06-15",
      base64Decoder: A?.base64Decoder ?? CF2.fromBase64,
      base64Encoder: A?.base64Encoder ?? CF2.toBase64,
      disableHostPrefix: A?.disableHostPrefix ?? false,
      endpointProvider: A?.endpointProvider ?? Oy4.defaultEndpointResolver,
      extensions: A?.extensions ?? [],
      httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? My4.defaultSTSHttpAuthSchemeProvider,
      httpAuthSchemes: A?.httpAuthSchemes ?? [{
        schemeId: "aws.auth#sigv4",
        identityProvider: B => B.getIdentityProvider("aws.auth#sigv4"),
        signer: new wy4.AwsSdkSigV4Signer()
      }, {
        schemeId: "smithy.api#noAuth",
        identityProvider: B => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
        signer: new qy4.NoAuthSigner()
      }],
      logger: A?.logger ?? new Ny4.NoOpLogger(),
      serviceId: A?.serviceId ?? "STS",
      urlParser: A?.urlParser ?? Ly4.parseUrl,
      utf8Decoder: A?.utf8Decoder ?? UF2.fromUtf8,
      utf8Encoder: A?.utf8Encoder ?? UF2.toUtf8
    };
  };
  EF2.getRuntimeConfig = Ry4;
}