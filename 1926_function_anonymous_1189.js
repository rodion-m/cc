f72 => {
  Object.defineProperty(f72, "__esModule", {
    value: true
  });
  f72.getRuntimeConfig = undefined;
  var yw4 = SW();
  var kw4 = zB();
  var _w4 = u4();
  var xw4 = wG();
  var v72 = ck();
  var b72 = mB();
  var vw4 = h60();
  var bw4 = x72();
  var fw4 = A => {
    return {
      apiVersion: "2011-06-15",
      base64Decoder: A?.base64Decoder ?? v72.fromBase64,
      base64Encoder: A?.base64Encoder ?? v72.toBase64,
      disableHostPrefix: A?.disableHostPrefix ?? false,
      endpointProvider: A?.endpointProvider ?? bw4.defaultEndpointResolver,
      extensions: A?.extensions ?? [],
      httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? vw4.defaultSTSHttpAuthSchemeProvider,
      httpAuthSchemes: A?.httpAuthSchemes ?? [{
        schemeId: "aws.auth#sigv4",
        identityProvider: B => B.getIdentityProvider("aws.auth#sigv4"),
        signer: new yw4.AwsSdkSigV4Signer()
      }, {
        schemeId: "smithy.api#noAuth",
        identityProvider: B => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
        signer: new kw4.NoAuthSigner()
      }],
      logger: A?.logger ?? new _w4.NoOpLogger(),
      serviceId: A?.serviceId ?? "STS",
      urlParser: A?.urlParser ?? xw4.parseUrl,
      utf8Decoder: A?.utf8Decoder ?? b72.fromUtf8,
      utf8Encoder: A?.utf8Encoder ?? b72.toUtf8
    };
  };
  f72.getRuntimeConfig = fw4;
}