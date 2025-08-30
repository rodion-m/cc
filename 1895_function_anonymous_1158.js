m92 => {
  Object.defineProperty(m92, "__esModule", {
    value: true
  });
  m92.getRuntimeConfig = undefined;
  var bz4 = SW();
  var fz4 = zB();
  var hz4 = u4();
  var gz4 = wG();
  var g92 = ck();
  var u92 = mB();
  var uz4 = l60();
  var mz4 = h92();
  var dz4 = A => {
    return {
      apiVersion: "2019-06-10",
      base64Decoder: A?.base64Decoder ?? g92.fromBase64,
      base64Encoder: A?.base64Encoder ?? g92.toBase64,
      disableHostPrefix: A?.disableHostPrefix ?? false,
      endpointProvider: A?.endpointProvider ?? mz4.defaultEndpointResolver,
      extensions: A?.extensions ?? [],
      httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? uz4.defaultSSOHttpAuthSchemeProvider,
      httpAuthSchemes: A?.httpAuthSchemes ?? [{
        schemeId: "aws.auth#sigv4",
        identityProvider: B => B.getIdentityProvider("aws.auth#sigv4"),
        signer: new bz4.AwsSdkSigV4Signer()
      }, {
        schemeId: "smithy.api#noAuth",
        identityProvider: B => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
        signer: new fz4.NoAuthSigner()
      }],
      logger: A?.logger ?? new hz4.NoOpLogger(),
      serviceId: A?.serviceId ?? "SSO",
      urlParser: A?.urlParser ?? gz4.parseUrl,
      utf8Decoder: A?.utf8Decoder ?? u92.fromUtf8,
      utf8Encoder: A?.utf8Encoder ?? u92.toUtf8
    };
  };
  m92.getRuntimeConfig = dz4;
}