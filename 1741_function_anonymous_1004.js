LcA => {
  Object.defineProperty(LcA, "__esModule", {
    value: true
  });
  LcA.getRuntimeConfig = undefined;
  var S14 = OW();
  var j14 = zB();
  var y14 = qG();
  var k14 = wG();
  var qcA = XB0();
  var NcA = mB();
  var _14 = ZB0();
  var x14 = wcA();
  var v14 = A => {
    return {
      apiVersion: "2019-06-10",
      base64Decoder: A?.base64Decoder ?? qcA.fromBase64,
      base64Encoder: A?.base64Encoder ?? qcA.toBase64,
      disableHostPrefix: A?.disableHostPrefix ?? false,
      endpointProvider: A?.endpointProvider ?? x14.defaultEndpointResolver,
      extensions: A?.extensions ?? [],
      httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? _14.defaultSSOOIDCHttpAuthSchemeProvider,
      httpAuthSchemes: A?.httpAuthSchemes ?? [{
        schemeId: "aws.auth#sigv4",
        identityProvider: B => B.getIdentityProvider("aws.auth#sigv4"),
        signer: new S14.AwsSdkSigV4Signer()
      }, {
        schemeId: "smithy.api#noAuth",
        identityProvider: B => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
        signer: new j14.NoAuthSigner()
      }],
      logger: A?.logger ?? new y14.NoOpLogger(),
      serviceId: A?.serviceId ?? "SSO OIDC",
      urlParser: A?.urlParser ?? k14.parseUrl,
      utf8Decoder: A?.utf8Decoder ?? NcA.fromUtf8,
      utf8Encoder: A?.utf8Encoder ?? NcA.toUtf8
    };
  };
  LcA.getRuntimeConfig = v14;
}