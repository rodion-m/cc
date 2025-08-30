LjA => {
  Object.defineProperty(LjA, "__esModule", {
    value: true
  });
  LjA.getRuntimeConfig = undefined;
  var Cv9 = MW();
  var Uv9 = zB();
  var Ev9 = V6();
  var $v9 = wG();
  var qjA = ny();
  var NjA = mB();
  var wv9 = G10();
  var qv9 = wjA();
  var Nv9 = A => {
    return {
      apiVersion: "2023-04-20",
      base64Decoder: A?.base64Decoder ?? qjA.fromBase64,
      base64Encoder: A?.base64Encoder ?? qjA.toBase64,
      disableHostPrefix: A?.disableHostPrefix ?? false,
      endpointProvider: A?.endpointProvider ?? qv9.defaultEndpointResolver,
      extensions: A?.extensions ?? [],
      httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? wv9.defaultBedrockHttpAuthSchemeProvider,
      httpAuthSchemes: A?.httpAuthSchemes ?? [{
        schemeId: "aws.auth#sigv4",
        identityProvider: B => B.getIdentityProvider("aws.auth#sigv4"),
        signer: new Cv9.AwsSdkSigV4Signer()
      }, {
        schemeId: "smithy.api#httpBearerAuth",
        identityProvider: B => B.getIdentityProvider("smithy.api#httpBearerAuth"),
        signer: new Uv9.HttpBearerAuthSigner()
      }],
      logger: A?.logger ?? new Ev9.NoOpLogger(),
      serviceId: A?.serviceId ?? "Bedrock",
      urlParser: A?.urlParser ?? $v9.parseUrl,
      utf8Decoder: A?.utf8Decoder ?? NjA.fromUtf8,
      utf8Encoder: A?.utf8Encoder ?? NjA.toUtf8
    };
  };
  LjA.getRuntimeConfig = Nv9;
}