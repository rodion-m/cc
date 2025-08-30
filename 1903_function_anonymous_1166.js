B62 => {
  Object.defineProperty(B62, "__esModule", {
    value: true
  });
  B62.getRuntimeConfig = undefined;
  var ZC4 = SW();
  var GC4 = zB();
  var YC4 = u4();
  var IC4 = wG();
  var e42 = ck();
  var A62 = mB();
  var WC4 = t60();
  var JC4 = t42();
  var XC4 = A => {
    return {
      apiVersion: "2019-06-10",
      base64Decoder: A?.base64Decoder ?? e42.fromBase64,
      base64Encoder: A?.base64Encoder ?? e42.toBase64,
      disableHostPrefix: A?.disableHostPrefix ?? false,
      endpointProvider: A?.endpointProvider ?? JC4.defaultEndpointResolver,
      extensions: A?.extensions ?? [],
      httpAuthSchemeProvider: A?.httpAuthSchemeProvider ?? WC4.defaultSSOOIDCHttpAuthSchemeProvider,
      httpAuthSchemes: A?.httpAuthSchemes ?? [{
        schemeId: "aws.auth#sigv4",
        identityProvider: B => B.getIdentityProvider("aws.auth#sigv4"),
        signer: new ZC4.AwsSdkSigV4Signer()
      }, {
        schemeId: "smithy.api#noAuth",
        identityProvider: B => B.getIdentityProvider("smithy.api#noAuth") || (async () => ({})),
        signer: new GC4.NoAuthSigner()
      }],
      logger: A?.logger ?? new YC4.NoOpLogger(),
      serviceId: A?.serviceId ?? "SSO OIDC",
      urlParser: A?.urlParser ?? IC4.parseUrl,
      utf8Decoder: A?.utf8Decoder ?? A62.fromUtf8,
      utf8Encoder: A?.utf8Encoder ?? A62.toUtf8
    };
  };
  B62.getRuntimeConfig = XC4;
}