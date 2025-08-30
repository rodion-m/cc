suA => {
  Object.defineProperty(suA, "__esModule", {
    value: true
  });
  suA.getRuntimeConfig = undefined;
  var Uo9 = OW();
  var Eo9 = zB();
  var $o9 = M41();
  var wo9 = wG();
  var nuA = RuA();
  var auA = mB();
  var qo9 = w20();
  var No9 = iuA();
  var Lo9 = A => {
    return {
      apiVersion: "2019-06-10",
      base64Decoder: A?.base64Decoder ?? nuA.fromBase64,
      base64Encoder: A?.base64Encoder ?? nuA.toBase64,
      disableHostPrefix: A?.disableHostPrefix ?? false,
      endpointProvider: A?.endpointProvider ?? No9.defaultEndpointResolver,
      extensions: A?.extensions ?? [],
      httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? qo9.defaultSSOHttpAuthSchemeProvider,
      httpAuthSchemes: A?.httpAuthSchemes ?? [{
        schemeId: "aws.auth#sigv4",
        identityProvider: B => B.getIdentityProvider("aws.auth#sigv4"),
        signer: new Uo9.AwsSdkSigV4Signer()
      }, {
        schemeId: "smithy.api#noAuth",
        identityProvider: B => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
        signer: new Eo9.NoAuthSigner()
      }],
      logger: A?.logger ?? new $o9.NoOpLogger(),
      serviceId: A?.serviceId ?? "SSO",
      urlParser: A?.urlParser ?? wo9.parseUrl,
      utf8Decoder: A?.utf8Decoder ?? auA.fromUtf8,
      utf8Encoder: A?.utf8Encoder ?? auA.toUtf8
    };
  };
  suA.getRuntimeConfig = Lo9;
}