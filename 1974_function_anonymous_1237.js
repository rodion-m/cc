hJ2 => {
  Object.defineProperty(hJ2, "__esModule", {
    value: true
  });
  hJ2.getRuntimeConfig = undefined;
  var jS4 = kW();
  var yS4 = zB();
  var kS4 = K6();
  var _S4 = wG();
  var bJ2 = A_();
  var fJ2 = mB();
  var xS4 = o70();
  var vS4 = vJ2();
  var bS4 = A => {
    return {
      apiVersion: "2019-06-10",
      base64Decoder: A?.base64Decoder ?? bJ2.fromBase64,
      base64Encoder: A?.base64Encoder ?? bJ2.toBase64,
      disableHostPrefix: A?.disableHostPrefix ?? false,
      endpointProvider: A?.endpointProvider ?? vS4.defaultEndpointResolver,
      extensions: A?.extensions ?? [],
      httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? xS4.defaultSSOOIDCHttpAuthSchemeProvider,
      httpAuthSchemes: A?.httpAuthSchemes ?? [{
        schemeId: "aws.auth#sigv4",
        identityProvider: B => B.getIdentityProvider("aws.auth#sigv4"),
        signer: new jS4.AwsSdkSigV4Signer()
      }, {
        schemeId: "smithy.api#noAuth",
        identityProvider: B => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
        signer: new yS4.NoAuthSigner()
      }],
      logger: A?.logger ?? new kS4.NoOpLogger(),
      serviceId: A?.serviceId ?? "SSO OIDC",
      urlParser: A?.urlParser ?? _S4.parseUrl,
      utf8Decoder: A?.utf8Decoder ?? fJ2.fromUtf8,
      utf8Encoder: A?.utf8Encoder ?? fJ2.toUtf8
    };
  };
  hJ2.getRuntimeConfig = bS4;
}