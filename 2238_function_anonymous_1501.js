xh2 => {
  Object.defineProperty(xh2, "__esModule", {
    value: true
  });
  xh2.resolveHttpAuthSchemeConfig = xh2.defaultBedrockRuntimeHttpAuthSchemeProvider = xh2.defaultBedrockRuntimeHttpAuthSchemeParametersProvider = undefined;
  var QY6 = OW();
  var OX0 = D8();
  var ZY6 = async (A, B, Q) => {
    return {
      operation: OX0.getSmithyContext(B).operation,
      region: (await OX0.normalizeProvider(A.region)()) || (() => {
        throw new Error("expected `region` to be configured for `aws.auth#sigv4`");
      })()
    };
  };
  xh2.defaultBedrockRuntimeHttpAuthSchemeParametersProvider = ZY6;
  function GY6(A) {
    return {
      schemeId: "aws.auth#sigv4",
      signingProperties: {
        name: "bedrock",
        region: A.region
      },
      propertiesExtractor: (B, Q) => ({
        signingProperties: {
          config: B,
          context: Q
        }
      })
    };
  }
  var YY6 = A => {
    let B = [];
    switch (A.operation) {
      default:
        B.push(GY6(A));
    }
    return B;
  };
  xh2.defaultBedrockRuntimeHttpAuthSchemeProvider = YY6;
  var IY6 = A => {
    let B = QY6.resolveAwsSdkSigV4Config(A);
    return Object.assign(B, {
      authSchemePreference: OX0.normalizeProvider(A.authSchemePreference ?? [])
    });
  };
  xh2.resolveHttpAuthSchemeConfig = IY6;
}