v52 => {
  Object.defineProperty(v52, "__esModule", {
    value: true
  });
  v52.getRuntimeConfig = undefined;
  var nU4 = SW();
  var aU4 = zB();
  var sU4 = u4();
  var rU4 = wG();
  var _52 = ck();
  var x52 = mB();
  var oU4 = F50();
  var tU4 = k52();
  var eU4 = A => {
    return {
      apiVersion: "2011-06-15",
      base64Decoder: A?.base64Decoder ?? _52.fromBase64,
      base64Encoder: A?.base64Encoder ?? _52.toBase64,
      disableHostPrefix: A?.disableHostPrefix ?? false,
      endpointProvider: A?.endpointProvider ?? tU4.defaultEndpointResolver,
      extensions: A?.extensions ?? [],
      httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? oU4.defaultSTSHttpAuthSchemeProvider,
      httpAuthSchemes: A?.httpAuthSchemes ?? [{
        schemeId: "aws.auth#sigv4",
        identityProvider: B => B.getIdentityProvider("aws.auth#sigv4"),
        signer: new nU4.AwsSdkSigV4Signer()
      }, {
        schemeId: "smithy.api#noAuth",
        identityProvider: B => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
        signer: new aU4.NoAuthSigner()
      }],
      logger: A?.logger ?? new sU4.NoOpLogger(),
      serviceId: A?.serviceId ?? "STS",
      urlParser: A?.urlParser ?? rU4.parseUrl,
      utf8Decoder: A?.utf8Decoder ?? x52.fromUtf8,
      utf8Encoder: A?.utf8Encoder ?? x52.toUtf8
    };
  };
  v52.getRuntimeConfig = eU4;
}