um2 => {
  Object.defineProperty(um2, "__esModule", {
    value: true
  });
  um2.getRuntimeConfig = undefined;
  var xJ6 = OW();
  var vJ6 = K31();
  var bJ6 = wG();
  var hm2 = Em2();
  var gm2 = mB();
  var fJ6 = RX0();
  var hJ6 = fm2();
  var gJ6 = A => {
    return {
      apiVersion: "2023-09-30",
      base64Decoder: A?.base64Decoder ?? hm2.fromBase64,
      base64Encoder: A?.base64Encoder ?? hm2.toBase64,
      disableHostPrefix: A?.disableHostPrefix ?? false,
      endpointProvider: A?.endpointProvider ?? hJ6.defaultEndpointResolver,
      extensions: A?.extensions ?? [],
      httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? fJ6.defaultBedrockRuntimeHttpAuthSchemeProvider,
      httpAuthSchemes: A?.httpAuthSchemes ?? [{
        schemeId: "aws.auth#sigv4",
        identityProvider: B => B.getIdentityProvider("aws.auth#sigv4"),
        signer: new xJ6.AwsSdkSigV4Signer()
      }],
      logger: A?.logger ?? new vJ6.NoOpLogger(),
      serviceId: A?.serviceId ?? "Bedrock Runtime",
      urlParser: A?.urlParser ?? bJ6.parseUrl,
      utf8Decoder: A?.utf8Decoder ?? gm2.fromUtf8,
      utf8Encoder: A?.utf8Encoder ?? gm2.toUtf8
    };
  };
  um2.getRuntimeConfig = gJ6;
}