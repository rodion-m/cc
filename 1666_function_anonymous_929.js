SPA => {
  Object.defineProperty(SPA, "__esModule", {
    value: true
  });
  SPA.getRuntimeConfig = undefined;
  var kk9 = MW();
  var _k9 = zB();
  var xk9 = V6();
  var vk9 = wG();
  var TPA = ny();
  var PPA = mB();
  var bk9 = g10();
  var fk9 = RPA();
  var hk9 = A => {
    return {
      apiVersion: "2011-06-15",
      base64Decoder: A?.base64Decoder ?? TPA.fromBase64,
      base64Encoder: A?.base64Encoder ?? TPA.toBase64,
      disableHostPrefix: A?.disableHostPrefix ?? false,
      endpointProvider: A?.endpointProvider ?? fk9.defaultEndpointResolver,
      extensions: A?.extensions ?? [],
      httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? bk9.defaultSTSHttpAuthSchemeProvider,
      httpAuthSchemes: A?.httpAuthSchemes ?? [{
        schemeId: "aws.auth#sigv4",
        identityProvider: B => B.getIdentityProvider("aws.auth#sigv4"),
        signer: new kk9.AwsSdkSigV4Signer()
      }, {
        schemeId: "smithy.api#noAuth",
        identityProvider: B => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
        signer: new _k9.NoAuthSigner()
      }],
      logger: A?.logger ?? new xk9.NoOpLogger(),
      serviceId: A?.serviceId ?? "STS",
      urlParser: A?.urlParser ?? vk9.parseUrl,
      utf8Decoder: A?.utf8Decoder ?? PPA.fromUtf8,
      utf8Encoder: A?.utf8Encoder ?? PPA.toUtf8
    };
  };
  SPA.getRuntimeConfig = hk9;
}