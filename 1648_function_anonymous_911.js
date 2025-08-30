jOA => {
  Object.defineProperty(jOA, "__esModule", {
    value: true
  });
  jOA.getRuntimeConfig = undefined;
  var BS9 = MW();
  var QS9 = zB();
  var ZS9 = V6();
  var GS9 = wG();
  var POA = ny();
  var SOA = mB();
  var YS9 = D10();
  var IS9 = TOA();
  var WS9 = A => {
    return {
      apiVersion: "2019-06-10",
      base64Decoder: A?.base64Decoder ?? POA.fromBase64,
      base64Encoder: A?.base64Encoder ?? POA.toBase64,
      disableHostPrefix: A?.disableHostPrefix ?? false,
      endpointProvider: A?.endpointProvider ?? IS9.defaultEndpointResolver,
      extensions: A?.extensions ?? [],
      httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? YS9.defaultSSOHttpAuthSchemeProvider,
      httpAuthSchemes: A?.httpAuthSchemes ?? [{
        schemeId: "aws.auth#sigv4",
        identityProvider: B => B.getIdentityProvider("aws.auth#sigv4"),
        signer: new BS9.AwsSdkSigV4Signer()
      }, {
        schemeId: "smithy.api#noAuth",
        identityProvider: B => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
        signer: new QS9.NoAuthSigner()
      }],
      logger: A?.logger ?? new ZS9.NoOpLogger(),
      serviceId: A?.serviceId ?? "SSO",
      urlParser: A?.urlParser ?? GS9.parseUrl,
      utf8Decoder: A?.utf8Decoder ?? SOA.fromUtf8,
      utf8Encoder: A?.utf8Encoder ?? SOA.toUtf8
    };
  };
  jOA.getRuntimeConfig = WS9;
}