HK2 => {
  Object.defineProperty(HK2, "__esModule", {
    value: true
  });
  HK2.getRuntimeConfig = undefined;
  var Gx4 = kW();
  var Yx4 = zB();
  var Ix4 = K6();
  var Wx4 = wG();
  var VK2 = A_();
  var KK2 = mB();
  var Jx4 = f70();
  var Xx4 = FK2();
  var Fx4 = A => {
    return {
      apiVersion: "2014-06-30",
      base64Decoder: A?.base64Decoder ?? VK2.fromBase64,
      base64Encoder: A?.base64Encoder ?? VK2.toBase64,
      disableHostPrefix: A?.disableHostPrefix ?? false,
      endpointProvider: A?.endpointProvider ?? Xx4.defaultEndpointResolver,
      extensions: A?.extensions ?? [],
      httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? Jx4.defaultCognitoIdentityHttpAuthSchemeProvider,
      httpAuthSchemes: A?.httpAuthSchemes ?? [{
        schemeId: "aws.auth#sigv4",
        identityProvider: B => B.getIdentityProvider("aws.auth#sigv4"),
        signer: new Gx4.AwsSdkSigV4Signer()
      }, {
        schemeId: "smithy.api#noAuth",
        identityProvider: B => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
        signer: new Yx4.NoAuthSigner()
      }],
      logger: A?.logger ?? new Ix4.NoOpLogger(),
      serviceId: A?.serviceId ?? "Cognito Identity",
      urlParser: A?.urlParser ?? Wx4.parseUrl,
      utf8Decoder: A?.utf8Decoder ?? KK2.fromUtf8,
      utf8Encoder: A?.utf8Encoder ?? KK2.toUtf8
    };
  };
  HK2.getRuntimeConfig = Fx4;
}